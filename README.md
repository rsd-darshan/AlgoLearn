# AlgoLearn

updated version of Repo

A complete **Data Structures & Algorithms** course in Java with a NeetCode-style **step-through playground**.

## Features

- 14 chapters, 37 lessons (Foundations → Advanced)
- MDX lessons with embedded visualizers
- Real Java execution with AST instrumentation (`java-tracer`)
- Step-through UI: variables, call stack, heap (arrays & linked lists), stdout

## Requirements

- Node.js 20+
- Java 17+ (JDK on PATH for `javac` / `java`)
- Maven (for building the tracer)

## Setup

```bash
cd dsa-java-site
npm install
npm run tracer:build   # builds java-tracer/target/tracer.jar
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Lessons show “not found” for every link?

Usually a **stale or duplicate** `next dev` process (port 3000 still bound). Fix:

```bash
# stop other Next dev servers, then:
npm run dev:clean
```

Confirm `content/lessons/` exists and is committed before deploying (lessons are read from disk at build/dev time).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js dev server |
| `npm run dev:clean` | Delete `.next` cache and start dev (fixes stuck 404s) |
| `npm run build` | Build tracer + production app |
| `npm run tracer:build` | Package Java tracer JAR |
| `npm run tracer:test` | Run tracer unit tests |

## Architecture

- **Next.js 16** App Router, Tailwind, shadcn/ui
- **`/api/run-java`** — runs `tracer.jar`, returns JSON trace
- **`java-tracer/`** — JavaParser instrumentation + `Tracer.snapshot()` runtime

## Deploy

Deploy to Vercel. Ensure the build step runs `tracer:build` and the deployment environment has **Java 17+** available for the API route (or swap `runJavaLocally` for Vercel Sandbox in production).
