package dsa.tracer;

import com.github.javaparser.JavaParser;
import com.github.javaparser.ast.CompilationUnit;
import com.github.javaparser.ast.NodeList;
import com.github.javaparser.ast.body.MethodDeclaration;
import com.github.javaparser.ast.expr.*;
import com.github.javaparser.ast.stmt.*;
import com.github.javaparser.ast.visitor.ModifierVisitor;

import java.util.*;

public class Instrumenter extends ModifierVisitor<Void> {
    private final Deque<Set<String>> scopes = new ArrayDeque<>();

    public static String instrument(String source) {
        CompilationUnit cu = new JavaParser().parse(source).getResult().orElseThrow();
        ensureImport(cu, "dsa.tracer.Tracer");
        ensureCommonImports(cu, source);
        new Instrumenter().visit(cu, null);
        return cu.toString();
    }

    private static void ensureImport(CompilationUnit cu, String fqcn) {
        boolean present = cu.getImports().stream()
                .anyMatch(i -> i.getNameAsString().equals(fqcn));
        if (!present) {
            cu.addImport(fqcn);
        }
    }

    /** Add standard DSA imports when beginners use types without importing them. */
    private static void ensureCommonImports(CompilationUnit cu, String source) {
        if (usesSymbol(source, "Arrays") && !hasUtilImport(cu, "Arrays")) {
            ensureImport(cu, "java.util.Arrays");
        }
        if (usesSymbol(source, "Collections") && !hasUtilImport(cu, "Collections")) {
            ensureImport(cu, "java.util.Collections");
        }
        String[] utilTypes = {
                "ArrayList", "HashMap", "HashSet", "LinkedList", "PriorityQueue",
                "Deque", "ArrayDeque", "Stack", "Map", "Set", "List", "Queue"
        };
        for (String type : utilTypes) {
            if (usesSymbol(source, type) && !hasUtilImport(cu, type) && !hasImport(cu, "java.util.*")) {
                ensureImport(cu, "java.util.*");
                return;
            }
        }
    }

    private static boolean hasUtilImport(CompilationUnit cu, String simpleName) {
        return hasImport(cu, "java.util." + simpleName) || hasImport(cu, "java.util.*");
    }

    private static boolean hasImport(CompilationUnit cu, String fqcn) {
        return cu.getImports().stream().anyMatch(i -> i.getNameAsString().equals(fqcn));
    }

    private static boolean usesSymbol(String source, String symbol) {
        return source.contains(symbol + ".")
                || source.contains(symbol + "<")
                || source.contains(symbol + " ")
                || source.contains(symbol + "[")
                || source.contains(symbol + "(");
    }

    @Override
    public MethodDeclaration visit(MethodDeclaration md, Void arg) {
        scopes.push(new LinkedHashSet<>());
        md.getParameters().forEach(p -> scopes.peek().add(p.getNameAsString()));

        super.visit(md, arg);

        md.getBody().ifPresent(body -> wrapMethodBody(md, body));
        scopes.pop();
        return md;
    }

    @Override
    public BlockStmt visit(BlockStmt block, Void arg) {
        scopes.push(new LinkedHashSet<>(scopes.isEmpty() ? Set.of() : new LinkedHashSet<>(scopes.peek())));

        NodeList<Statement> updated = new NodeList<>();

        // Process statements one-by-one: collect the declaration first (so nested
        // loops inherit variables declared before them), then visit, then snapshot.
        for (Statement stmt : new NodeList<>(block.getStatements())) {
            collectDeclarations(stmt);

            Statement transformed = (Statement) stmt.accept(this, arg);
            if (transformed == null) continue;

            if (stmt instanceof ReturnStmt) {
                updated.add(returnEventStmt((ReturnStmt) stmt));
                updated.add(transformed);
                continue;
            }
            updated.add(transformed);
            if (shouldSnapshotAfter(transformed)) {
                updated.add(snapshotStmt(transformed));
            }
        }

        block.setStatements(updated);
        scopes.pop();
        return block;
    }

    @Override
    public ForStmt visit(ForStmt stmt, Void arg) {
        Set<String> inherited = scopes.isEmpty() ? Set.of() : scopes.peek();
        Set<String> loopScope = new LinkedHashSet<>(inherited);
        for (Expression init : stmt.getInitialization()) {
            if (init instanceof VariableDeclarationExpr declaration) {
                declaration.getVariables().forEach(v -> loopScope.add(v.getNameAsString()));
            }
        }

        scopes.push(loopScope);
        super.visit(stmt, arg);
        int line = stmt.getBegin().map(p -> p.line).orElse(1);
        stmt.setBody(wrapLoopBody(stmt.getBody(), line));
        scopes.pop();
        return stmt;
    }

    @Override
    public ForEachStmt visit(ForEachStmt stmt, Void arg) {
        Set<String> inherited = scopes.isEmpty() ? Set.of() : scopes.peek();
        Set<String> loopScope = new LinkedHashSet<>(inherited);
        stmt.getVariable().getVariables().forEach(v -> loopScope.add(v.getNameAsString()));

        scopes.push(loopScope);
        super.visit(stmt, arg);
        int line = stmt.getBegin().map(p -> p.line).orElse(1);
        stmt.setBody(wrapLoopBody(stmt.getBody(), line));
        scopes.pop();
        return stmt;
    }

    @Override
    public WhileStmt visit(WhileStmt stmt, Void arg) {
        Set<String> inherited = scopes.isEmpty() ? Set.of() : scopes.peek();
        scopes.push(new LinkedHashSet<>(inherited));
        super.visit(stmt, arg);
        int line = stmt.getBegin().map(p -> p.line).orElse(1);
        stmt.setBody(wrapLoopBody(stmt.getBody(), line));
        scopes.pop();
        return stmt;
    }

    @Override
    public DoStmt visit(DoStmt stmt, Void arg) {
        Set<String> inherited = scopes.isEmpty() ? Set.of() : scopes.peek();
        scopes.push(new LinkedHashSet<>(inherited));
        super.visit(stmt, arg);
        int line = stmt.getBegin().map(p -> p.line).orElse(1);
        stmt.setBody(wrapLoopBody(stmt.getBody(), line));
        scopes.pop();
        return stmt;
    }

    @Override
    public IfStmt visit(IfStmt stmt, Void arg) {
        super.visit(stmt, arg);
        stmt.setThenStmt(wrapInlineReturn(stmt.getThenStmt()));
        stmt.getElseStmt().ifPresent(elseStmt -> stmt.setElseStmt(wrapInlineReturn(elseStmt)));
        return stmt;
    }

    private void collectDeclarations(Statement stmt) {
        if (scopes.isEmpty()) return;
        Set<String> scope = scopes.peek();
        if (stmt instanceof ExpressionStmt exprStmt
                && exprStmt.getExpression() instanceof VariableDeclarationExpr declaration) {
            declaration.getVariables().forEach(vd -> scope.add(vd.getNameAsString()));
        }
    }

    private boolean shouldSnapshotAfter(Statement stmt) {
        return !(stmt instanceof EmptyStmt)
                && !(stmt instanceof BlockStmt)
                && !(stmt instanceof ReturnStmt)
                && !(stmt instanceof BreakStmt)
                && !(stmt instanceof ContinueStmt)
                && !(stmt instanceof ThrowStmt);
    }

    private Statement snapshotStmt(Statement after) {
        int line = after.getBegin().map(p -> p.line).orElse(1);
        return snapshotStmtAtLine(line);
    }

    private Statement snapshotStmtAtLine(int line) {
        MethodCallExpr snapshot = new MethodCallExpr("Tracer.snapshot");
        snapshot.addArgument(new IntegerLiteralExpr(String.valueOf(line)));

        Set<String> vars = scopes.isEmpty() ? Set.of() : scopes.peek();
        for (String name : new TreeSet<>(vars)) {
            snapshot.addArgument(new StringLiteralExpr(name));
            snapshot.addArgument(new NameExpr(name));
        }

        return new ExpressionStmt(snapshot);
    }

    private Statement wrapLoopBody(Statement body, int line) {
        BlockStmt asBlock;
        if (body.isBlockStmt()) {
            asBlock = body.asBlockStmt();
        } else {
            asBlock = new BlockStmt(new NodeList<>(body));
        }

        NodeList<Statement> updated = new NodeList<>();
        updated.add(snapshotStmtAtLine(line));
        updated.addAll(asBlock.getStatements());
        return new BlockStmt(updated);
    }

    private void wrapMethodBody(MethodDeclaration md, BlockStmt body) {
        String methodName = md.getNameAsString();
        int line = md.getBegin().map(p -> p.line).orElse(1);

        NodeList<Statement> original = new NodeList<>(body.getStatements());
        BlockStmt tryBlock = new BlockStmt(original);
        BlockStmt finallyBlock = new BlockStmt();
        finallyBlock.addStatement(new ExpressionStmt(new MethodCallExpr("Tracer.exit")));
        if (methodName.equals("main")) {
            finallyBlock.addStatement(new ExpressionStmt(new MethodCallExpr("Tracer.dumpToFile")));
        }

        TryStmt tryFinally = new TryStmt();
        tryFinally.setTryBlock(tryBlock);
        tryFinally.setCatchClauses(new NodeList<>());
        tryFinally.setFinallyBlock(finallyBlock);

        NodeList<Statement> wrapped = new NodeList<>();
        if (methodName.equals("main")) {
            wrapped.add(new ExpressionStmt(new MethodCallExpr("Tracer.init")));
        }
        wrapped.add(enterStmt(md, methodName, line));
        wrapped.add(tryFinally);
        body.setStatements(wrapped);
    }

    private Statement enterStmt(MethodDeclaration md, String methodName, int line) {
        MethodCallExpr enter = new MethodCallExpr("Tracer.enter");
        enter.addArgument(new StringLiteralExpr(methodName));
        enter.addArgument(new IntegerLiteralExpr(String.valueOf(line)));
        md.getParameters().forEach(p -> {
            String name = p.getNameAsString();
            enter.addArgument(new StringLiteralExpr(name));
            enter.addArgument(new NameExpr(name));
        });
        return new ExpressionStmt(enter);
    }

    private Statement returnEventStmt(ReturnStmt returnStmt) {
        int line = returnStmt.getBegin().map(p -> p.line).orElse(1);
        MethodCallExpr ret = new MethodCallExpr("Tracer.returnLine");
        ret.addArgument(new IntegerLiteralExpr(String.valueOf(line)));
        return new ExpressionStmt(ret);
    }

    private Statement wrapInlineReturn(Statement stmt) {
        if (stmt instanceof ReturnStmt returnStmt) {
            BlockStmt block = new BlockStmt();
            block.addStatement(returnEventStmt(returnStmt));
            block.addStatement(returnStmt);
            return block;
        }
        return stmt;
    }
}
