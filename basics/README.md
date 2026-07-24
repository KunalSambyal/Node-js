# Node.js Core Modules & Architecture Master Guide (TypeScript)

A comprehensive, single-source reference guide covering fundamental Node.js concepts, core modules (`os`, `crypto`, `url`, `events`, `stream`, `path`, `fs`), global objects, TypeScript array methods, call stack execution, and event loop priority queues.

---

## Development & Build Commands

This module is built using TypeScript and ES Module (`import`) syntax.

```bash
# Run in live development mode with auto-reload (using tsx watch)
npm run dev

# Compile TypeScript to JavaScript in ./dist (using tsc)
npm run build

# Run the compiled production JavaScript code
npm start
```

---

## 1. Node.js Fundamentals & Global Objects

### What is Node.js?

Node.js is an open-source, cross-platform JavaScript runtime environment built on Google Chrome's V8 engine. It enables JavaScript code to execute on the server side outside the browser using an event-driven, non-blocking I/O model.

---

### Global Objects Deep Dive

In Node.js, **Global Objects** are built-in objects, functions, and variables available in all modules without using `require()` or `import`.

#### 1. `global` / `globalThis` Object

`globalThis` is the top-level namespace object in Node.js (equivalent to `window` in browsers). Properties attached to `globalThis` are accessible across the entire application.

```ts
// Global type declaration
declare global {
    var appName: string | undefined;
}

globalThis.appName = "NodeBasics Master App";
console.log(globalThis.appName); // Output: NodeBasics Master App
```

---

#### 2. `process` Object

The `process` global provides information about, and control over, the running Node.js process:

- `process.env`: Environment variables (e.g. `process.env.PORT` or `process.env.NODE_ENV`).
- `process.argv`: Command-line arguments array passed when running the script.
- `process.cwd()`: Current Working Directory path of the Node.js process.
- `process.pid`: Operating system Process ID (PID).
- `process.exit(code)`: Immediately terminates the process (`0` for success, `1` for error).
- `process.nextTick(callback)`: Schedules a high-priority microtask callback.

```ts
console.log("Node Version:", process.version);
console.log("OS Platform:", process.platform);
console.log("Process ID:", process.pid);
console.log("Current Directory:", process.cwd());
```

---

#### 3. Module-Scoped Globals (`__dirname` & `__filename` in ES Modules)

In ES Modules (`"type": "module"`), `__dirname` and `__filename` are derived using `node:url` and `node:path`:

```ts
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
```

---

#### 4. `Buffer` Class

`Buffer` is a built-in global class used to handle raw binary data streams directly in memory (essential for file I/O, network sockets, and crypto operations).

```ts
const buf: Buffer = Buffer.from("Hello Node", "utf-8");

console.log(buf); // Output raw bytes: <Buffer 48 65 6c 6c 6f 20 4e 6f 64 65>
console.log(buf.toString("utf-8")); // Output decoded string: "Hello Node"
```

---

#### 5. `console` Object

Provides utilities for stdout/stderr logging, benchmarking, and tabular formatting:

```ts
interface ConceptEntry {
    concept: string;
    description: string;
}

console.time("ExecutionTimer");
const tableData: ConceptEntry[] = [
    { concept: "global", description: "Root global scope object" },
    { concept: "process", description: "Process metadata & env variables" },
];
console.table(tableData);
console.timeEnd("ExecutionTimer");
```

---

#### 6. Timer Globals

- `setTimeout(callback, delay)`: Executes callback after a delay in milliseconds (Timers Phase).
- `clearTimeout(timerId)`: Cancels a pending timeout timer.
- `setInterval(callback, interval)`: Repeatedly executes callback every interval.
- `clearInterval(intervalId)`: Stops a recurring interval.
- `setImmediate(callback)`: Schedules callback to execute in the Check phase of the Event Loop.

---

## 2. Core Built-In Node.js Modules

### A. Operating System Module (`node:os`)

Provides system-level information about the host operating system, memory, CPU, and directories.

```ts
import os from "node:os";

console.log("OS Platform:", os.platform()); // 'win32', 'linux', 'darwin'
console.log("OS Architecture:", os.arch()); // 'x64', 'arm64'
console.log("Home Directory:", os.homedir());
console.log("Temp Directory:", os.tmpdir());
console.log("CPU Cores:", os.cpus().length);
console.log("Free Memory (GB):", os.freemem() / (1024 * 1024 * 1024));
console.log("Total Memory (GB):", os.totalmem() / (1024 * 1024 * 1024));
```

---

### B. Cryptography Module (`node:crypto`)

Provides cryptographic functionality including secure random ID generation, hashing, and HMAC signature verification.

```ts
import crypto from "node:crypto";

// 1. Generate unique random UUID v4
const id: string = crypto.randomUUID();

// 2. Generate secure random bytes (tokens, secrets)
const resetToken: string = crypto.randomBytes(16).toString("hex");

// 3. One-Way SHA-256 Hashing
const text = "hello node";
const sha256Hash: string = crypto
    .createHash("sha256")
    .update(text)
    .digest("hex");

// 4. HMAC Signed Token Generation & Verification
const secret = "my-super-secret-key";
const payload = "user_id=101";
const signature: string = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("hex");
```

---

### C. URL & Query Parameters Module (`node:url`)

Provides utilities for parsing, constructing, and manipulating URLs and search query parameters.

```ts
import { URL, URLSearchParams } from "node:url";

const parsedUrl = new URL("https://api.example.com/users?page=2&limit=10");

console.log(parsedUrl.hostname); // "api.example.com"
console.log(parsedUrl.pathname); // "/users"
console.log(parsedUrl.searchParams.get("page")); // "2"

// Modifying search parameters
parsedUrl.searchParams.set("page", "5");
console.log(parsedUrl.href);

// Creating encoded query string
const query = new URLSearchParams({ search: "typescript", page: "1" });
console.log(query.toString()); // "search=typescript&page=1"
```

---

### D. Event Emitter Pattern (`node:events`)

Node.js is built around an event-driven architecture. The `EventEmitter` class allows raising (`emit`) and handling (`on` / `once`) custom asynchronous events.

```ts
import EventEmitter from "node:events";

interface OrderPayload {
    orderId: string;
    amount: number;
}

const eventEmitter = new EventEmitter();

// Register event listener
eventEmitter.on("order:created", (payload: OrderPayload) => {
    console.log(`Processing order ${payload.orderId} for $${payload.amount}`);
});

// Register one-time listener
eventEmitter.once("system:start", () => {
    console.log("System initialized");
});

// Emit events
eventEmitter.emit("system:start");
eventEmitter.emit("order:created", { orderId: "ORD-99", amount: 150 });
```

---

### E. Node.js Streams & Pipelines (`node:stream`)

Streams process data piece-by-piece in chunks without loading large files completely into memory, making applications memory-efficient.

- **Readable Stream**: Source of data.
- **Writable Stream**: Destination where data is written.
- **Transform Stream**: Reads data, modifies it, and passes it forward.
- **`pipeline`**: Safely pipes streams together with automatic error handling.

```ts
import { Readable, Transform, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";

const readableStream = Readable.from(["hello ", "node.js ", "streams"]);

const uppercaseTransform = new Transform({
    transform(chunk, _encoding, callback) {
        callback(null, chunk.toString().toUpperCase());
    },
});

const writableStream = new Writable({
    write(chunk, _encoding, callback) {
        console.log("Chunk received:", chunk.toString());
        callback();
    },
});

async function runPipeline() {
    await pipeline(readableStream, uppercaseTransform, writableStream);
    console.log("Pipeline completed successfully");
}
runPipeline();
```

---

### F. Path Module (`node:path`)

Provides utilities for formatting and resolving cross-platform file paths across Windows (`\`) and POSIX (`/`) systems.

```ts
import path from "node:path";

const filePath: string = path.join(process.cwd(), "data.json");
console.log(path.extname(filePath)); // ".json"
console.log(path.basename(filePath)); // "data.json"
```

---

### G. File System Module (`node:fs`)

Used for reading, writing, and updating files synchronously or asynchronously.

#### Synchronous Reading (Blocking Main Thread)

```ts
import fs from "node:fs";

try {
    const data: string = fs.readFileSync(filePath, "utf-8");
    console.log("Length:", data.length);
} catch (err) {
    if (err instanceof Error) console.error(err.message);
}
```

#### Asynchronous Reading (Non-Blocking Callback)

```ts
interface UserRecord {
    id: number;
    name: string;
}

interface DataFile {
    users: UserRecord[];
}

fs.readFile(
    filePath,
    "utf-8",
    (err: NodeJS.ErrnoException | null, data: string) => {
        if (err) throw err;
        const parsed: DataFile = JSON.parse(data);
        console.log("Loaded users:", parsed.users.length);
    },
);
```

---

## 3. Array Higher-Order Methods with TypeScript

TypeScript provides strict type safety when filtering, mapping, and reducing array data.

### A. `map()`

Transforms each item in an array and returns a new array of the exact same length.

```ts
interface User {
    name: string;
    role: string;
}

const users: User[] = [
    { name: "Alice", role: "Developer" },
    { name: "Bob", role: "Designer" },
];

const names: string[] = users.map((user: User) => user.name);
```

---

### B. `filter()` with Type Guards

Returns a new array containing only elements that satisfy the test condition. Type guards filter out `null` and `undefined` safely.

```ts
type NullableUser = User | null | undefined;

const mixed: NullableUser[] = [{ name: "Alice", role: "Dev" }, null, undefined];

function isNonNullUser(u: NullableUser): u is User {
    return Boolean(u);
}

const cleanUsers: User[] = mixed.filter(isNonNullUser);
```

---

### C. `find()`, `some()`, `every()`, `reduce()`

```ts
// find(): Returns first match or undefined
const found: User | undefined = users.find((u: User) => u.name === "Alice");

// some(): Returns boolean if at least one item matches
const hasDev: boolean = users.some((u: User) => u.role === "Developer");

// every(): Returns boolean if all items match
const allDevs: boolean = users.every((u: User) => u.role === "Developer");

// reduce(): Aggregates items to single output value
const totalPrice: number = [10, 20, 30].reduce(
    (sum: number, num: number) => sum + num,
    0,
);
```

---

## 4. Call Stack & Stack Overflow

### The Call Stack (LIFO)

JavaScript runs on a single thread using a Call Stack that executes functions in a **Last-In, First-Out (LIFO)** order. When a function is called, it is pushed onto the stack. When it finishes execution, it is popped off.

### Stack Overflow

Calling a function recursively without a termination base case fills up memory limits, throwing a `RangeError: Maximum call stack size exceeded`.

```ts
function recurse(): void {
    recurse();
}
// recurse(); // Stack Overflow
```

---

## 5. Node.js Event Loop & Execution Priorities

Node.js executes synchronous code first, followed by microtask queues, and then macrotask phase queues.

### Execution Priority Hierarchy

1. **Synchronous Code**: Main thread Call Stack execution.
2. **`process.nextTick()` Queue**: Highest priority microtask in Node.js.
3. **Promise Microtasks**: `Promise.then()`, `Promise.catch()`, `queueMicrotask()`.
4. **Macrotasks / Timers**: `setTimeout()` and `setInterval()`.
5. **Check Phase**: `setImmediate()`.

---

### `setTimeout(fn, 0)` vs `setImmediate()`

- `setTimeout(fn, 0)` runs in the **Timers Phase**.
- `setImmediate(fn)` runs in the **Check Phase**.
- Inside I/O callbacks (like `fs.readFile`), the Poll phase completes first, so `setImmediate()` **always executes before** `setTimeout(fn, 0)`.

```ts
import fs from "node:fs";

fs.readFile(__filename, () => {
    setTimeout(() => console.log("Timeout"), 0);
    setImmediate(() => console.log("Immediate"));
});
// Output inside I/O:
// Immediate
// Timeout
```
