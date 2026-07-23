# Node.js Learning & Backend Development

Welcome to the Node.js learning repository! This repo contains structured notes, hands-on code examples, module breakdowns, and practical exercises covering Node.js core concepts and backend development.

---

## Repository Structure

```text
Node-Js/
├── basics/
│   ├── index.js           # Hands-on runnable code covering Node.js concepts & Event Loop
│   ├── README.md          # Comprehensive master notes on Node.js core & async architecture
│   ├── data.json          # Sample JSON dataset used for file system & array operations
│   └── package.json       # Project dependencies & npm scripts
├── typescript-setup/
│   ├── src/index.ts       # TypeScript Node.js setup & type system demonstration
│   ├── tsconfig.json      # Compiler configuration options
│   └── README.md          # Complete TypeScript setup & fundamentals guide
├── mini-projects/
│   └── cli-notes-app/     # CLI Notes App using process.argv & fs persistence
└── README.md
```

---

## Modules Overview

### 1. [`basics/`](./basics/) - Node.js Core Fundamentals

Contains in-depth notes and runnable code for foundational Node.js concepts:

- **Global Objects**: `global`, `process` (env, argv, pid, cwd), `__dirname`, `__filename`, `Buffer`, `console`, and Timer globals.
- **Module Systems**: CommonJS (`require` / `module.exports`) vs ES Modules (`import` / `export`).
- **Path & File System**: Path resolution with `path.join()`, sync vs async file handling using `fs` module, JSON parsing (`JSON.parse` / `JSON.stringify`).
- **Array Higher-Order Methods**: Practical code examples for `map()`, `filter()`, `find()`, `some()`, `every()`, `reduce()`, and array cleanup patterns like `filter(Boolean)`.
- **Call Stack Execution**: LIFO stack mechanics, function execution contexts, and recursion stack overflow limits.
- **Node.js Event Loop Priority**: Synchronous code ➔ `process.nextTick()` microtasks ➔ Promise microtasks ➔ Macrotasks / Event Loop phases (`setTimeout`, `setImmediate`).

**Read full notes**: [`basics/README.md`](./basics/README.md)  
**Run code demo**: [`basics/index.js`](./basics/index.js)

---

### 2. [`typescript-setup/`](./typescript-setup/) - TypeScript for Node.js

Complete guide to setting up TypeScript with Node.js, `tsconfig.json` compiler options, npm build scripts (`tsx watch`, `tsc`), primitives, interfaces, and type aliases.

**Read full guide**: [`typescript-setup/README.md`](./typescript-setup/README.md)  
**Run TS demo**: `cd typescript-setup && npm run dev`

---

## Mini Projects

- [`CLI Notes App`](./mini-projects/cli-notes-app/)

---

## How to Run Code Examples Locally

```bash
cd basics
node index.js
```

---

## Learning Roadmap & Phases

This repository follows a structured learning roadmap:

1. **Phase 1**: Node.js Core & Async JavaScript (Current)
2. **Phase 2**: HTTP & Express.js REST APIs
3. **Phase 3**: Databases & ORMs (MySQL, PostgreSQL, Prisma)
4. **Phase 4**: Authentication & Authorization (JWT, Sessions, Passwords)
5. **Phase 5**: API Security & Input Validation (Zod, Helmet, CORS)
6. **Phase 6**: File Uploads & Cloud Storage
7. **Phase 7**: Automated Testing (Vitest/Jest, Supertest)
8. **Phase 8**: Containerization & Deployment (Docker, Render/Railway)

---

## Author

**Kunal Sambyal**
