# Node.js & TypeScript Backend Development

Welcome to the Node.js learning repository! This repo contains structured notes, hands-on TypeScript code examples, core module breakdowns, and practical mini-projects covering Node.js architecture and backend development.

---

## Recommended Learning Path

Since all backend code in this repository is written in **TypeScript**, follow this step-by-step learning path:

1. **Step 1: [`typescript-setup/`](./typescript-setup/) (Prerequisite)**
    - Learn why TypeScript exists (Static vs Dynamic typing).
    - Configure `tsconfig.json` compiler options line-by-line.
    - Set up npm scripts (`tsx watch`, `tsc`, `node dist/`).
    - Master TypeScript fundamentals (`interface`, `type`, `tuples`, defensive types `unknown`/`never`).

2. **Step 2: [`basics/`](./basics/) (Node.js Core APIs in TypeScript)**
    - Master Node.js runtime architecture and built-in modules in TypeScript.
    - Core Modules: `os`, `crypto`, `url`, `events` (EventEmitter), `stream`, `path`, `fs`.
    - Async Execution: Call Stack, recursion limits, and Event Loop priority queues (`process.nextTick`, `Promise`, `setTimeout`, `setImmediate`).

3. **Step 3: [`mini-projects/`](./mini-projects/) (Hands-on Practice)**
    - Build practical command-line tools using TypeScript and Node.js core APIs.
    - [`cli-notes-app`](./mini-projects/cli-notes-app/): CLI notes manager with process argument parsing and async `fs/promises` persistence.
    - [`file-sorting`](./mini-projects/file-sorting/): Automatic extension-based file sorting utility with `fs/promises` and `path`.

---

## Repository Structure

```text
Node-Js/
├── typescript-setup/
│   ├── src/index.ts       # TypeScript Node.js setup & type system demonstration
│   ├── tsconfig.json      # Compiler configuration options
│   └── README.md          # Complete TypeScript setup & fundamentals guide
├── basics/
│   ├── index.ts           # Core Node.js modules & Event Loop in TypeScript
│   ├── README.md          # Comprehensive master notes on Node.js core & async architecture
│   ├── data.json          # Sample JSON dataset used for file system & array operations
│   └── package.json       # Project dependencies & npm scripts
├── mini-projects/
│   ├── cli-notes-app/     # CLI Notes App using process.argv & fs/promises persistence
│   └── file-sorting/      # Extension-based file organizer using fs/promises & path
└── README.md              # Root repository overview (This file)
```

---

## How to Run Code Examples

### Step 1: TypeScript Setup Demo

```bash
cd typescript-setup
npm install
npm run dev
```

### Step 2: Node.js Basics Demo (TypeScript)

```bash
cd basics
npm install
npm run dev
```

### Step 3: CLI Notes App

```bash
cd mini-projects/cli-notes-app
node index.js show
```

---

## Learning Roadmap & Phases

This repository follows a structured learning roadmap outlined in [`Follow.md`](./Follow.md):

1. **Phase 1**: Node.js Core & Async JavaScript / TypeScript (Current)
2. **Phase 2**: HTTP & Express.js REST APIs
3. **Phase 3**: Databases & ORMs (MySQL, PostgreSQL, Prisma)
4. **Phase 4**: Authentication & Authorization (JWT, Sessions, Passwords)
5. **Phase 5**: API Security & Input Validation (Zod, Helmet, CORS)
6. **Phase 6**: File Uploads & Cloud Storage
7. **Phase 7**: Automated Testing (Vitest/Jest, Supertest)
8. **Phase 8**: Containerization & Deployment (Docker, Render/Railway)

---

## Author

**_Kunal Sambyal_**
