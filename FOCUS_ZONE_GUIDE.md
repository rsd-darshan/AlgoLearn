# 🎯 Focus Zone - Complete User Guide

## Overview

Focus Zone is a **true distraction-free whiteboard workspace** for deep DSA learning. Draw, sketch, and take notes on a unified canvas while seamlessly embedding websites and accessing an AI mentor—all without tab switching.

## Getting Started

### Access Focus Zone
1. Open the app: `http://localhost:3000`
2. Click **"Focus Zone"** in the header navbar (⚡ icon)
3. Or navigate directly: `http://localhost:3000/focus`

---

## Layout

```
┌─────────────────────────────────────────────────────────────┐
│  + Open | Quick Links | Cmd+B = AlgoBot | Cmd+D = Tools   │ ← Top bar
├─────────────────────────────────────────────────────────────┤
│ [TOOLS]                                                     │
│ ✏️ 📦 T 🧹                                                  │
│ Stroke: ■ | Fill: ■ | Width: ─▮─ 2px                       │ ← Drawing toolbar
│ [Clear] [Export PNG]                                        │
│                                                             │
│  ✏️  (You can draw here)                                   │
│  ╱╲  (Sketch diagrams)                                     │
│ ╱  ╲ (Take notes)         [YouTube]    [ChatGPT]           │
│                           ┌───────────┐ ┌──────────┐       │
│     📦 (Shapes)           │ Website 1 │ │ Website2 │ ← Floating windows
│                           └───────────┘ └──────────┘
│                                                             │
│                           [AlgoBot]                         │
│                           ┌─────────┐                       │
│                           │ Array   │← Floating chat panel  │
│                           │ two-sum │  (Cmd+B to toggle)   │
│                           │ . . .   │                       │
│                           └─────────┘                       │
│                                                             │
│         (All on ONE white canvas - draw anywhere!)         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## Features

### 1. Whiteboard Drawing Tools

**Access toolbar:**
- Click visible toolbar in top-left, or
- Press `Cmd+D` to toggle toolbar visibility

**Drawing Tools:**
- **✏️ Pencil**: Freehand drawing
  - Click and drag to draw
  - Adjustable stroke width (1-20px)
  - Choose any color
  
- **📦 Shape**: Draw rectangles
  - Click and drag to draw rectangle
  - Choose stroke color and fill color
  - Fill can be transparent or solid
  
- **T Text**: Text tool (coming soon)

- **🧹 Eraser**: Clear drawings (coming soon)

**Toolbar Controls:**
- **Stroke Color**: Click to pick line/border color
- **Fill Color**: Click to pick fill color for shapes
- **Stroke Width**: Slider to adjust thickness (1-20px)
- **Clear All**: Erase entire canvas
- **Export PNG**: Download your drawing as image

**Drawing Tips:**
- Draw anywhere on the white canvas
- Multiple drawings layer on top of each other
- Export before closing to save your work
- Use for: pseudocode, diagrams, notes, visualizations

---

### 2. Website Windows

**Add a Website:**
- Click **"+ Open"** button
- Choose from presets or enter custom URL

**Preset Websites:**
- 🔗 **NeetCode** - LeetCode problem solutions
- 🎥 **YouTube** - Video tutorials
- 🤖 **ChatGPT** - AI assistance
- 💻 **LeetCode** - Coding problems
- 📚 **MDN Docs** - Web/JavaScript reference

**Window Controls:**
- **Drag** by the header to move anywhere
- **Resize** from bottom-right corner
- **Maximize** - makes window full-screen
- **Minimize** - collapses to header only
- **Close** - removes window (red X button)
- Multiple windows can **overlap** freely

**Custom URL:**
```
Example inputs:
- example.com         → https://example.com
- https://google.com  → https://google.com
- dev.to              → https://dev.to
```

---

### 2. AlgoBot - AI Learning Mentor

**Toggle with:** `Cmd+B` (or `Ctrl+B` on Windows/Linux)

**What is AlgoBot?**
An intelligent AI mentor that guides you through structured learning phases instead of just answering questions.

**Learning Cycle:**

1. **Assess 📋** - Quick quiz to gauge understanding
   - "How familiar are you with arrays?"
   - "What's Big O notation?"

2. **Teach 📚** - Clear explanation with examples
   - Concept breakdown
   - Java code examples
   - Real-world analogies

3. **Practice 💪** - Small coding problems
   - "Solve this easy problem..."
   - Apply the concept immediately

4. **Verify ✅** - Check your solution
   - "Is your approach correct?"
   - "Here's a hint..."
   - Feedback on reasoning

5. **Reflect 🤔** - Solidify learning
   - "What did you learn?"
   - "Want more practice?"
   - Identify gaps

**How to Use:**

1. Select **Concept** (Array, Linked List, Hash Map, etc.)
2. Enter **Problem** (two-sum, contains-duplicate, etc.)
3. Type your question/response
4. Press **Enter** or click **→**
5. AlgoBot responds with phase-appropriate guidance
6. Conversation history auto-saves

**Features:**
- **Draggable header** - move anywhere on canvas
- **Resizable** - drag bottom-right corner to resize
- **Minimizable** - collapse to header-only
- **Full chat history** - all messages saved
- **Concept mastery tracking** - sees what you've learned
- **Auto-scroll** - scrolls to latest message
- **Loading indicator** - shows when thinking

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Cmd+B` | Toggle AlgoBot open/close |
| `Ctrl+B` | Toggle AlgoBot (Windows/Linux) |
| `Cmd+D` | Toggle drawing toolbar |
| `Ctrl+D` | Toggle drawing toolbar (Windows/Linux) |
| `Enter` | Send message in AlgoBot |
| `Shift+Enter` | New line in AlgoBot input |

---

## Tips & Tricks

### Complete Study Setup Example

1. **Start on the whiteboard:**
   - Pencil tool selected by default
   - Write your problem statement
   - Sketch initial approach/pseudocode

2. **Open websites for reference:**
   - Click "+ Open" → Select "LeetCode"
   - Click "+ Open" → Select "ChatGPT"
   - Arrange them overlapping on canvas

3. **Open AlgoBot mentor:**
   - Press `Cmd+B`
   - Select concept (e.g., "Arrays")
   - Ask for guidance on your approach

4. **Your actual workflow:**
   - **Draw** pseudocode on whiteboard
   - **Read** problem on LeetCode window
   - **Consult** ChatGPT for syntax help
   - **Learn** from AlgoBot with guided questions
   - **Refine** your drawing based on feedback
   - Everything visible at once - **no tab switching!**

5. **When done:**
   - Export PNG of your whiteboard notes
   - Save session (auto-saved every 30 seconds anyway)

### Window Management

**Stack windows:**
- Drag each window to slightly different positions
- Creates organized layers you can flip between

**Full-screen a website:**
- Click maximize button to fullscreen
- Click minimize to return to floating

**Close unnecessary windows:**
- Close to reduce clutter
- Add new ones anytime with "+ Open"

### AlgoBot Tips

**For maximum learning:**
- Start with a concept (not a specific problem)
- Let AlgoBot teach first, then practice
- Answer honestly about your understanding
- Complete the full learning cycle (all 5 phases)

**Concepts to practice:**
- Arrays & Strings
- Linked Lists
- Stacks & Queues
- Hash Maps
- Trees
- Graphs
- Dynamic Programming
- Sorting
- Binary Search

---

## Data Persistence

Everything is **automatically saved every 30 seconds:**

✅ Window positions, sizes, and URLs
✅ AlgoBot chat history
✅ Mastered concepts
✅ Session duration and stats

**On page reload:**
- Windows return to previous positions
- Chat history is restored
- All state preserved

---

## Limitations & Notes

⚠️ **Same-origin restrictions:** Some websites (with strict CORS policies) may not load in iframes. Try:
- Different website
- Go back to browser tab
- Use a proxy service

✅ **Supported websites:**
- YouTube ✓
- NeetCode ✓
- LeetCode ✓ (requires login)
- ChatGPT ✓
- MDN Docs ✓
- Most public sites ✓

❌ **May not work:**
- Bank login pages (security)
- Some enterprise sites (CORS)
- Sites with frame-busting scripts

---

## Future Enhancements

🚀 Planned features:
- Whiteboard drawing tools (sketch while studying)
- Voice input for AlgoBot questions
- Session export (JSON + PDF with transcript)
- Keyboard shortcuts for tool palettes
- Multiplayer focus sessions
- Analytics dashboard (learning velocity)

---

## Troubleshooting

### AlgoBot not responding?
1. Check `.env.local` has `HF_TOKEN` (already configured)
2. Restart dev server: `npm run dev`
3. Check browser console for errors (F12)

### Website won't load in window?
1. Try a different website
2. Check if site allows iframes
3. Some sites block embedding intentionally

### Windows disappeared on reload?
1. Refresh again (`Cmd+R`)
2. Clear localStorage if stuck: `localStorage.clear()` in console
3. Session should restore

### Cmd+B not working?
- Make sure Focus Zone window is focused (click on it)
- Try `Ctrl+B` if on Windows/Linux
- Check if browser has override (some do)

---

## Configuration

**HF_TOKEN** is already set in `.env.local`:
```
HF_TOKEN=YOUR_HUGGING_FACE_TOKEN
```

This enables AlgoBot to respond with AI-powered learning guidance.

---

## Architecture

**Components:**
- `unified-whiteboard.tsx` - Main canvas
- `website-input-bar.tsx` - Top bar with controls
- `floating-window.tsx` - Individual iframe windows
- `algobot-floating-panel.tsx` - Chat interface

**State Management:**
- React Context for session state
- localStorage for persistence
- Auto-save every 30 seconds

**API:**
- `/api/focus-zone/algobot` - AI learning endpoint (HuggingFace Llama 3.1)

---

## Questions?

Start with AlgoBot! Press `Cmd+B` and ask:
- "How do I solve two-sum?"
- "Explain hash maps"
- "What's Big O for binary search?"

Happy learning! 🚀
