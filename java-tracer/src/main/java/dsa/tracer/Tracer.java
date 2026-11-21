package dsa.tracer;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;

import java.io.PrintStream;
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

public final class Tracer {
    private static final Gson GSON = new GsonBuilder().disableHtmlEscaping().create();
    private static final List<Map<String, Object>> EVENTS = new ArrayList<>();
    private static final Map<String, Object> HEAP = new LinkedHashMap<>();
    private static final IdentityHashMap<Object, String> IDS = new IdentityHashMap<>();
    private static final AtomicInteger REF = new AtomicInteger(1);
    private static final Deque<String> CALL_STACK = new ArrayDeque<>();
    private static PrintStream originalOut;
    private static int frame = 0;
    private static final int MAX_EVENTS = 10_000;
    private static boolean truncated = false;

    private Tracer() {}

    public static void init() {
        EVENTS.clear();
        HEAP.clear();
        IDS.clear();
        CALL_STACK.clear();
        frame = 0;
        truncated = false;
        REF.set(1);
        originalOut = System.out;
        System.setOut(new PrintStream(originalOut, true) {
            @Override
            public void print(String s) {
                Tracer.stdout(s);
                originalOut.print(s);
            }

            @Override
            public void print(int x) {
                print(String.valueOf(x));
            }

            @Override
            public void print(long x) {
                print(String.valueOf(x));
            }

            @Override
            public void print(boolean x) {
                print(String.valueOf(x));
            }

            @Override
            public void print(Object x) {
                print(String.valueOf(x));
            }

            @Override
            public void println(String s) {
                Tracer.stdout(s + System.lineSeparator());
                originalOut.println(s);
            }

            @Override
            public void println(int x) {
                println(String.valueOf(x));
            }

            @Override
            public void println(long x) {
                println(String.valueOf(x));
            }

            @Override
            public void println(boolean x) {
                println(String.valueOf(x));
            }

            @Override
            public void println(Object x) {
                println(String.valueOf(x));
            }
        });
    }

    public static void enter(String method, int line, Object... pairs) {
        CALL_STACK.push(method);
        if (truncated) return;
        Map<String, Object> args = new LinkedHashMap<>();
        for (int i = 0; i + 1 < pairs.length; i += 2) {
            String name = String.valueOf(pairs[i]);
            Object val = pairs[i + 1];
            args.put(name, ValueSerializer.serialize(val, HEAP, REF, IDS));
        }
        Map<String, Object> e = new LinkedHashMap<>();
        e.put("kind", "call");
        e.put("method", method);
        e.put("args", args);
        e.put("line", line);
        e.put("frame", frame);
        e.put("callStack", stackSnapshot());
        addEvent(e);
        frame++;
    }

    public static void exit() {
        if (!CALL_STACK.isEmpty()) CALL_STACK.pop();
        if (frame > 0) frame--;
        if (CALL_STACK.isEmpty() && originalOut != null) {
            System.setOut(originalOut);
        }
    }

    public static void stdout(String text) {
        if (truncated) return;
        Map<String, Object> e = new LinkedHashMap<>();
        e.put("kind", "stdout");
        e.put("text", text);
        e.put("callStack", stackSnapshot());
        addEvent(e);
    }

    public static void snapshot(int line, Object... pairs) {
        if (truncated) return;
        Map<String, Object> locals = new LinkedHashMap<>();
        for (int i = 0; i + 1 < pairs.length; i += 2) {
            String name = String.valueOf(pairs[i]);
            Object val = pairs[i + 1];
            locals.put(name, ValueSerializer.serialize(val, HEAP, REF, IDS));
        }
        Map<String, Object> e = new LinkedHashMap<>();
        e.put("kind", "step");
        e.put("line", line);
        e.put("locals", locals);
        e.put("frame", Math.max(0, frame));
        e.put("callStack", stackSnapshot());
        addEvent(e);
    }

    public static void returnLine(int line) {
        if (truncated) return;
        Map<String, Object> e = new LinkedHashMap<>();
        e.put("kind", "return");
        e.put("value", null);
        e.put("line", line);
        e.put("frame", Math.max(0, frame - 1));
        e.put("callStack", stackSnapshot());
        addEvent(e);
    }

    public static void exception(String type, String message, int line) {
        Map<String, Object> e = new LinkedHashMap<>();
        e.put("kind", "exception");
        e.put("type", type);
        e.put("message", message);
        e.put("line", line);
        e.put("callStack", stackSnapshot());
        addEvent(e);
    }

    private static void addEvent(Map<String, Object> e) {
        if (EVENTS.size() >= MAX_EVENTS) {
            truncated = true;
            return;
        }
        EVENTS.add(e);
    }

    public static Map<String, Object> result(String source, String className) {
        Map<String, Object> out = new LinkedHashMap<>();
        out.put("events", EVENTS);
        out.put("source", source);
        out.put("className", className);
        out.put("truncated", truncated);
        out.put("heap", HEAP);
        return out;
    }

    public static void dumpToFile() {
        String path = System.getenv("DSA_TRACE_OUT");
        if (path == null || path.isBlank()) return;
        try {
            String source = System.getenv("DSA_SOURCE") != null ? System.getenv("DSA_SOURCE") : "";
            String className = System.getenv("DSA_CLASS") != null ? System.getenv("DSA_CLASS") : "Main";
            String json = GSON.toJson(result(source, className));
            java.nio.file.Files.writeString(java.nio.file.Path.of(path), json);
        } catch (Exception ignored) {
        }
    }

    private static List<String> stackSnapshot() {
        ArrayList<String> stack = new ArrayList<>(CALL_STACK);
        Collections.reverse(stack);
        return stack;
    }
}
