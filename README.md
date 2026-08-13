# Node.js Backend Engineering & Core Runtime Architecture

Welcome to the Node.js learning repository! This repository contains structured notes, hands-on JavaScript and TypeScript code examples, core module breakdowns, and practical backend mini-projects covering Node.js architecture and system development.

---

## TypeScript Prerequisites

This project uses TypeScript. Make sure you know basic TypeScript (interfaces, types, and compiler configuration) before exploring the codebase.

---

## Recommended Learning Path

Follow this step-by-step learning path:

1. **Step 1: [`basics/`](./basics/) (Node.js Core APIs & Architecture)**
    - Master Node.js runtime architecture and built-in modules.
    - Core Modules: `os`, `crypto`, `url`, `events` (EventEmitter), `stream`, `path`, `fs`.
    - Async Execution: Call Stack, recursion limits, and Event Loop priority queues (`process.nextTick`, `Promise`, `setTimeout`, `setImmediate`).

2. **Step 2: [`mini-projects/`](./mini-projects/) (Hands-on Practice)**
    - Build practical command-line tools using Node.js core APIs.
    - [`file-sorting`](./mini-projects/file-sorting/): Automatic extension-based file sorting utility with `fs/promises` and `path`.
    - [`file-transfer-util`](./mini-projects/file-transfer-util/): Asynchronous file transfer utility.

---

## Repository Structure

```text
node-js/
├── basics/
│   ├── index.ts           # Core Node.js modules & Event Loop demonstration
│   ├── README.md          # Comprehensive master notes on Node.js core & async architecture
│   ├── data.json          # Sample JSON dataset used for file system & array operations
│   └── package.json       # Project dependencies & npm scripts
├── mini-projects/
│   ├── file-sorting/      # Extension-based file organizer using fs/promises & path
│   └── file-transfer-util/# Asynchronous file transfer utility
└── README.md              # Root repository overview (This file)
```

---

## How to Run Code Examples

### Step 1: Node.js Basics Demo

```bash
cd basics
npm install
npm run dev
```

### Step 2: File Sorting Mini-Project

```bash
cd mini-projects/file-sorting
npm install
npm run dev
```

---

## Learning Roadmap & Phases

This repository follows a structured learning roadmap outlined in [`Follow.md`](./Follow.md):

1. **Phase 1**: Node.js Core & Async JavaScript / TypeScript (Current)
2. **Phase 2**: HTTP & Express.js REST APIs
3. **Phase 3**: Databases & ORMs (MySQL, PostgreSQL, Prisma, SQLAlchemy)
4. **Phase 4**: Authentication & Authorization (JWT, Sessions, Passwords)
5. **Phase 5**: API Security & Input Validation (Zod, Helmet, CORS)
6. **Phase 6**: File Uploads & Cloud Storage
7. **Phase 7**: Automated Testing (Vitest/Jest, Supertest)
8. **Phase 8**: Containerization & Deployment (Docker, Render/Railway)

---

## Author

**Kunal Sambyal**
