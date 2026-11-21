package dsa.tracer;

import com.github.javaparser.JavaParser;
import com.github.javaparser.ast.CompilationUnit;
import com.github.javaparser.ast.body.ClassOrInterfaceDeclaration;
import com.github.javaparser.ast.body.MethodDeclaration;
import com.github.javaparser.ast.body.Parameter;
import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;

import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public class Runner {
    private static final Gson GSON = new Gson();
    private static final Pattern CLASS_NAME = Pattern.compile("class\\s+(\\w+)");

    public static void main(String[] args) throws Exception {
        String input = new String(System.in.readAllBytes(), StandardCharsets.UTF_8).trim();
        JsonObject req = GSON.fromJson(input, JsonObject.class);
        String source = req.get("source").getAsString();
        String stdin = req.has("stdin") ? req.get("stdin").getAsString() : "";

        List<String> testInputs = null;
        if (req.has("testInputs") && req.get("testInputs").isJsonArray()) {
            JsonArray arr = req.get("testInputs").getAsJsonArray();
            testInputs = new ArrayList<>();
            for (int i = 0; i < arr.size(); i++) {
                testInputs.add(arr.get(i).getAsString());
            }
        }

        String originalSource = source;
        source = maybeInjectMain(source, testInputs);

        String className = extractClassName(source);
        Path workDir = Files.createTempDirectory("dsa-tracer-");
        Path traceFile = workDir.resolve("trace.json");

        try {
            String instrumented = Instrumenter.instrument(source);
            Path javaFile = workDir.resolve(className + ".java");
            Files.writeString(javaFile, instrumented);

            String cp = Path.of(Runner.class.getProtectionDomain().getCodeSource().getLocation().toURI()).toString();

            ProcessBuilder compile = new ProcessBuilder(
                    "javac", "-cp", cp, javaFile.toString());
            compile.directory(workDir.toFile());
            compile.redirectErrorStream(true);
            Process compileProc = compile.start();
            String compileOut = new String(compileProc.getInputStream().readAllBytes());
            boolean compiled = compileProc.waitFor(15, TimeUnit.SECONDS);
            if (!compiled) {
                compileProc.destroyForcibly();
                printError(originalSource, className, "Compilation timed out after 15 seconds.");
                return;
            }

            if (compileProc.exitValue() != 0) {
                printError(originalSource, className, compileOut);
                return;
            }

            ProcessBuilder run = new ProcessBuilder(
                    "java", "-cp", cp + File.pathSeparator + workDir, className);
            run.directory(workDir.toFile());
            run.environment().put("DSA_TRACE_OUT", traceFile.toString());
            run.environment().put("DSA_SOURCE", originalSource);
            run.environment().put("DSA_CLASS", className);
            Process runProc = run.start();
            CompletableFuture<String> programOutFuture = readAsync(runProc.getInputStream());
            CompletableFuture<String> runErrFuture = readAsync(runProc.getErrorStream());

            if (!stdin.isEmpty()) {
                runProc.getOutputStream().write(stdin.getBytes(StandardCharsets.UTF_8));
            }
            runProc.getOutputStream().close();

            boolean finished = runProc.waitFor(8, TimeUnit.SECONDS);
            if (!finished) {
                runProc.destroyForcibly();
                printError(originalSource, className, "Execution timed out after 8 seconds.");
                return;
            }
            String programOut = programOutFuture.get(1, TimeUnit.SECONDS);
            String runErr = runErrFuture.get(1, TimeUnit.SECONDS);

            if (Files.exists(traceFile)) {
                String traceJson = Files.readString(traceFile);
                JsonObject trace = GSON.fromJson(traceJson, JsonObject.class);
                System.out.println(trace);
                return;
            }

            if (runProc.exitValue() != 0) {
                printError(originalSource, className, runErr.isEmpty() ? programOut : runErr);
                return;
            }

            printError(originalSource, className, "No trace produced. Ensure a main method exists.");
        } finally {
            deleteRecursive(workDir);
        }
    }

    private static String maybeInjectMain(String source, List<String> userInputs) {
        if (source.contains("public static void main")) return source;

        try {
            CompilationUnit cu = new JavaParser().parse(source).getResult().orElse(null);
            if (cu == null) return source;

            ClassOrInterfaceDeclaration cls = cu.findFirst(ClassOrInterfaceDeclaration.class).orElse(null);
            if (cls == null) return source;

            String className = cls.getNameAsString();

            MethodDeclaration target = cls.getMethods().stream()
                    .filter(m -> m.isPublic() && !m.isStatic() && !m.getNameAsString().equals("main"))
                    .findFirst().orElse(null);

            if (target == null) return source;

            List<Parameter> params = target.getParameters();
            StringBuilder call = new StringBuilder();
            call.append("        ").append(className).append(" _sol = new ").append(className).append("();\n");
            call.append("        _sol.").append(target.getNameAsString()).append("(");
            for (int i = 0; i < params.size(); i++) {
                if (i > 0) call.append(", ");
                String type = params.get(i).getTypeAsString();
                String raw = (userInputs != null && i < userInputs.size()) ? userInputs.get(i) : null;
                call.append(raw != null && !raw.isBlank() ? parseUserInput(raw, type) : defaultValue(type));
            }
            call.append(");");

            String marker = "    public static void main(String[] args) {\n" + call + "\n    }\n}";
            int lastBrace = source.lastIndexOf('}');
            if (lastBrace < 0) return source;
            return source.substring(0, lastBrace) + marker;
        } catch (Exception e) {
            return source;
        }
    }

    /** Convert a user-typed value (e.g. "[1,2,3,4,5]") to a Java literal for the given type. */
    static String parseUserInput(String raw, String type) {
        raw = raw.trim();
        type = type.replaceAll("\\s+", "");
        return switch (type) {
            case "int", "long", "double", "float", "short", "byte" -> raw.isEmpty() ? "0" : raw;
            case "boolean" -> raw.isEmpty() ? "false" : raw;
            case "char" -> {
                if (raw.isEmpty()) yield "'a'";
                if (raw.startsWith("'")) yield raw;
                yield "'" + raw.charAt(0) + "'";
            }
            case "String" -> {
                if (raw.startsWith("\"")) yield raw;
                yield "\"" + raw + "\"";
            }
            case "int[]" -> parseIntArray(raw);
            case "int[][]" -> parseInt2DArray(raw);
            case "long[]" -> parseLongArray(raw);
            case "double[]" -> raw.isEmpty() ? "new double[]{}" : "new double[]{" + stripBrackets(raw) + "}";
            case "boolean[]" -> raw.isEmpty() ? "new boolean[]{}" : "new boolean[]{" + stripBrackets(raw) + "}";
            case "String[]" -> parseStringArray(raw);
            case "char[]" -> parseCharArray(raw);
            case "char[][]" -> parseChar2DArray(raw);
            case "boolean[][]" -> parseBoolean2DArray(raw);
            case "List<Integer>" -> {
                String inner = stripBrackets(raw);
                yield "new java.util.ArrayList<>(java.util.Arrays.asList(" + wrapIntegers(inner) + "))";
            }
            case "List<String>" -> {
                String inner = stripBrackets(raw);
                yield "new java.util.ArrayList<>(java.util.Arrays.asList(" + wrapStrings(inner) + "))";
            }
            default -> defaultValue(type);
        };
    }

    private static String parseIntArray(String raw) {
        String inner = stripBrackets(raw);
        if (inner.isEmpty()) return "new int[]{}";
        return "new int[]{" + inner + "}";
    }

    private static String parseLongArray(String raw) {
        String inner = stripBrackets(raw);
        if (inner.isEmpty()) return "new long[]{}";
        // append L to each element
        String[] parts = inner.split(",");
        StringBuilder sb = new StringBuilder("new long[]{");
        for (int i = 0; i < parts.length; i++) {
            if (i > 0) sb.append(",");
            sb.append(parts[i].trim()).append("L");
        }
        return sb.append("}").toString();
    }

    private static String parseInt2DArray(String raw) {
        // e.g. [[1,2],[3,4]] → new int[][]{{1,2},{3,4}}
        raw = raw.trim();
        if (raw.startsWith("[")) raw = raw.substring(1);
        if (raw.endsWith("]")) raw = raw.substring(0, raw.length() - 1);
        // replace inner [] with {}
        String converted = raw.replaceAll("\\[", "{").replaceAll("\\]", "}");
        return "new int[][]{" + converted + "}";
    }

    private static String parseStringArray(String raw) {
        String inner = stripBrackets(raw);
        if (inner.isEmpty()) return "new String[]{}";
        String[] parts = splitTopLevel(inner);
        StringBuilder sb = new StringBuilder("new String[]{");
        for (int i = 0; i < parts.length; i++) {
            if (i > 0) sb.append(",");
            String p = parts[i].trim();
            if (!p.startsWith("\"")) p = "\"" + p + "\"";
            sb.append(p);
        }
        return sb.append("}").toString();
    }

    private static String parseCharArray(String raw) {
        String inner = stripBrackets(raw);
        if (inner.isEmpty()) return "new char[]{}";
        String[] parts = inner.split(",");
        StringBuilder sb = new StringBuilder("new char[]{");
        for (int i = 0; i < parts.length; i++) {
            if (i > 0) sb.append(",");
            String p = parts[i].trim().replace("'", "");
            sb.append("'").append(p.isEmpty() ? "a" : p.charAt(0)).append("'");
        }
        return sb.append("}").toString();
    }

    private static String parseChar2DArray(String raw) {
        raw = raw.trim();
        if (raw.startsWith("[")) raw = raw.substring(1);
        if (raw.endsWith("]")) raw = raw.substring(0, raw.length() - 1);
        String[] rows = splitTopLevel(raw.trim());
        StringBuilder sb = new StringBuilder("new char[][]{");
        for (int i = 0; i < rows.length; i++) {
            if (i > 0) sb.append(",");
            String row = rows[i].trim();
            if (row.startsWith("[")) row = row.substring(1);
            if (row.endsWith("]")) row = row.substring(0, row.length() - 1);
            String[] chars = row.split(",");
            sb.append("{");
            for (int j = 0; j < chars.length; j++) {
                if (j > 0) sb.append(",");
                String c = chars[j].trim().replace("\"", "").replace("'", "").trim();
                if (c.isEmpty()) c = ".";
                sb.append("'").append(c.charAt(0)).append("'");
            }
            sb.append("}");
        }
        return sb.append("}").toString();
    }

    private static String parseBoolean2DArray(String raw) {
        raw = raw.trim();
        if (raw.startsWith("[")) raw = raw.substring(1);
        if (raw.endsWith("]")) raw = raw.substring(0, raw.length() - 1);
        String converted = raw.replaceAll("\\[", "{").replaceAll("\\]", "}");
        return "new boolean[][]{" + converted + "}";
    }

    private static String wrapIntegers(String csv) {
        if (csv.isEmpty()) return "";
        String[] parts = csv.split(",");
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < parts.length; i++) {
            if (i > 0) sb.append(",");
            sb.append(parts[i].trim());
        }
        return sb.toString();
    }

    private static String wrapStrings(String csv) {
        if (csv.isEmpty()) return "";
        String[] parts = splitTopLevel(csv);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < parts.length; i++) {
            if (i > 0) sb.append(",");
            String p = parts[i].trim();
            if (!p.startsWith("\"")) p = "\"" + p + "\"";
            sb.append(p);
        }
        return sb.toString();
    }

    private static String stripBrackets(String raw) {
        raw = raw.trim();
        if (raw.startsWith("[")) raw = raw.substring(1);
        if (raw.endsWith("]")) raw = raw.substring(0, raw.length() - 1);
        return raw.trim();
    }

    /** Split by commas but respect nested brackets. */
    private static String[] splitTopLevel(String s) {
        List<String> parts = new ArrayList<>();
        int depth = 0;
        StringBuilder cur = new StringBuilder();
        for (char c : s.toCharArray()) {
            if (c == '[' || c == '(') depth++;
            else if (c == ']' || c == ')') depth--;
            if (c == ',' && depth == 0) {
                parts.add(cur.toString());
                cur = new StringBuilder();
            } else {
                cur.append(c);
            }
        }
        if (!cur.isEmpty()) parts.add(cur.toString());
        return parts.toArray(new String[0]);
    }

    private static String defaultValue(String type) {
        return switch (type.replaceAll("\\s+", "")) {
            case "int" -> "0";
            case "long" -> "0L";
            case "double" -> "0.0";
            case "float" -> "0.0f";
            case "boolean" -> "false";
            case "char" -> "'a'";
            case "byte" -> "(byte)0";
            case "short" -> "(short)0";
            case "int[]" -> "new int[]{1,2,3,4}";
            case "int[][]" -> "new int[][]{{1,2},{3,4}}";
            case "long[]" -> "new long[]{1L,2L,3L}";
            case "double[]" -> "new double[]{1.0,2.0,3.0}";
            case "boolean[]" -> "new boolean[]{true,false}";
            case "char[]" -> "new char[]{'a','b','c'}";
            case "char[][]" -> "new char[][]{ {'5','3','.','.','7','.','.','.','.'},{'6','.','.','1','9','5','.','.','.'},{'.','9','8','.','.','.','.','6','.'},{'8','.','.','.','6','.','.','.','3'},{'4','.','.','8','.','3','.','.','1'},{'7','.','.','.','2','.','.','.','6'},{'.','6','.','.','.','.','2','8','.'},{'.','.','.','4','1','9','.','.','5'},{'.','.','.','.','8','.','.','7','9'} }";
            case "boolean[][]" -> "new boolean[][]{{true,false},{false,true}}";
            case "String" -> "\"hello\"";
            case "String[]" -> "new String[]{\"a\",\"b\",\"c\"}";
            case "List<Integer>" -> "new java.util.ArrayList<>(java.util.Arrays.asList(1,2,3))";
            case "List<String>" -> "new java.util.ArrayList<>(java.util.Arrays.asList(\"a\",\"b\"))";
            default -> "null";
        };
    }

    private static String extractClassName(String source) {
        Matcher m = CLASS_NAME.matcher(source);
        if (m.find()) return m.group(1);
        return "Main";
    }

    private static CompletableFuture<String> readAsync(InputStream stream) {
        return CompletableFuture.supplyAsync(() -> {
            try {
                return new String(stream.readAllBytes(), StandardCharsets.UTF_8);
            } catch (IOException e) {
                return e.getMessage();
            }
        });
    }

    private static void printError(String source, String className, String err) {
        JsonObject out = new JsonObject();
        out.add("events", GSON.toJsonTree(java.util.List.of()));
        out.addProperty("source", source);
        out.addProperty("className", className);
        out.addProperty("compileError", err);
        System.out.println(out);
    }

    private static void deleteRecursive(Path path) throws IOException {
        if (Files.isDirectory(path)) {
            try (var stream = Files.list(path)) {
                for (Path p : stream.toList()) deleteRecursive(p);
            }
        }
        Files.deleteIfExists(path);
    }
}
