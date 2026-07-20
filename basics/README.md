# Node.js Basics

A concise guide to Node.js core modules, global objects, file system operations, JavaScript array methods, call stack execution, and event loop priorities.

---

## 1. Node.js Fundamentals & Global Objects

### What is Node.js?

Node.js is an open-source, cross-platform JavaScript runtime environment built on Google Chrome's V8 engine. It allows JavaScript code to run on the server side outside the browser.

---

### Global Objects Deep Dive

In Node.js, **Global Objects** are built-in objects, functions, and variables available in all modules without using `require()` or `import`.

#### 1. `global` Object

`global` is the top-level namespace object in Node.js (equivalent to `window` in browsers or `globalThis` in standard modern JS). Properties attached to `global` are available everywhere in the application.

```js
// Attaching a property to the global scope
global.appName = "NodeBasics App";

console.log(appName); // Output: NodeBasics App
```

---

#### 2. `process` Object

The `process` global provides information about, and control over, the current Node.js application process.

- `process.env`: Contains environment variables (e.g. `process.env.PORT` or `process.env.NODE_ENV`).
- `process.argv`: Array containing command-line arguments passed when launching the script.
- `process.cwd()`: Returns the Current Working Directory of the process.
- `process.pid`: Returns the operating system Process ID (PID).
- `process.exit(code)`: Exits the process immediately (0 for success, 1 for error).
- `process.nextTick(callback)`: Schedules a high-priority microtask.

```js
console.log("Node Version:", process.version);
console.log("OS Platform:", process.platform);
console.log("Process ID:", process.pid);
console.log("Current Directory:", process.cwd());
```

---

#### 3. Module-Scoped Globals (`__dirname` & `__filename`)

In CommonJS modules, Node.js injects two special path variables into every module wrapper:

- **`__dirname`**: The absolute path of the directory containing the current file.
- **`__filename`**: The absolute path of the current file itself.

```js
console.log(__dirname); // Output: Node-Js\basics
console.log(__filename); // Output: Node-Js\basics\index.js
```

---

#### 4. `Buffer` Class

`Buffer` is a built-in global class used to handle raw binary data streams directly in memory. It is essential when handling file I/O, network sockets, or crypto operations.

```js
// Creating a buffer from a string
const buf = Buffer.from("Hello Node", "utf-8");

console.log(buf); // Output raw bytes: <Buffer 48 65 6c 6c 6f 20 4e 6f 64 65>
console.log(buf.toString("utf-8")); // Output decoded string: "Hello Node"
```

---

#### 5. `console` Object

The `console` global provides methods for logging to standard output (`stdout`) and standard error (`stderr`).

- `console.log()`: Standard informational output.
- `console.error()`: Outputs error messages to stderr.
- `console.table()`: Displays tabular data as a clean formatted table.
- `console.time(label)` & `console.timeEnd(label)`: Benchmarks code execution time in milliseconds.

```js
console.time("LoopPerformance");
for (let i = 0; i < 1000000; i++) {}
console.timeEnd("LoopPerformance"); // Output: LoopPerformance: ~1.2ms
```

---

#### 6. Timer Globals

Global functions for scheduling code execution:

- `setTimeout(callback, delay)`: Executes callback after delay in milliseconds.
- `clearTimeout(timerId)`: Cancels a pending timeout timer.
- `setInterval(callback, interval)`: Repeatedly executes callback every interval milliseconds.
- `clearInterval(intervalId)`: Stops a recurring interval.
- `setImmediate(callback)`: Schedules callback to execute in the Check phase of the Event Loop.

---

### CommonJS vs ES Modules

Node.js supports two module formats:

- **CommonJS (`require`)**: The default synchronous module system in Node.js.

````js
   const fs = require("fs");
   module.exports = { ... };
   ```
- **ES Modules (`import`)**: The modern asynchronous module format. Requires `"type": "module"` in `package.json`.
   ```js
   import fs from "fs";
   export default ...;
   ```

---

## 2. Core Modules & File System

### Path Module (`path`)

Provides utilities for working with file paths safely across operating systems (Windows vs Linux/Mac).

```js
const path = require("path");
const filePath = path.join(__dirname, "data.json");
````

### File System (`fs`)

Used for reading, writing, and manipulating files.

#### Synchronous Reading (Blocking Main Thread)

```js
const fs = require("fs");
try {
    const data = fs.readFileSync(filePath, "utf-8");
    console.log("Length:", data.length);
} catch (err) {
    console.error("Read error:", err.message);
}
```

#### Asynchronous Reading (Non-Blocking)

```js
fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) throw err;
    const users = JSON.parse(data).users;
    console.log("Users loaded:", users.length);
});
```

---

## 3. Array Higher-Order Methods

JavaScript array methods make data transformation, filtering, and aggregation clean and readable.

### A. `map()`

Transforms each item in an array and returns a new array of the exact same length.

```js
const users = [
    { name: "Alice", role: "Developer" },
    { name: "Bob", role: "Designer" },
];

const names = users.map((user) => user.name);
// Output: ["Alice", "Bob"]
```

---

### B. `filter()`

Returns a new array containing only elements that satisfy the test condition.

```js
const numbers = [10, 25, 30, 45];
const greaterThanTwenty = numbers.filter((n) => n > 20);
// Output: [25, 30, 45]

// Utility pattern: Cleaning falsy values (null, undefined, "", false, 0)
const mixed = ["Alice", null, "Bob", undefined];
const cleanUsers = mixed.filter(Boolean);
// Output: ["Alice", "Bob"]
```

---

### C. `find()`

Searches an array and returns the **first** element that matches the condition. Returns `undefined` if no match is found.

```js
const users = [
    { id: 1, name: "Alice" },
    { id: 2, name: "Bob" },
];

const userTwo = users.find((u) => u.id === 2);
// Output: { id: 2, name: "Bob" }
```

---

### D. `some()`

Checks if **at least one** element passes the condition. Returns a boolean (`true` or `false`).

```js
const users = [
    { name: "Alice", role: "Developer" },
    { name: "Bob", role: "Designer" },
];

const hasDeveloper = users.some((u) => u.role === "Developer");
// Output: true
```

---

### E. `every()`

Checks if **every single** element passes the condition. Returns a boolean (`true` or `false`).

```js
const scores = [80, 90, 85, 95];
const allPassed = scores.every((score) => score >= 70);
// Output: true
```

---

### F. `reduce()`

Reduces an array down to a single output value (such as a total sum or object aggregate) by running a reducer function on each item.

```js
const items = [
    { name: "Laptop", price: 1000 },
    { name: "Phone", price: 500 },
];

const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
// Output: 1500
```

---

## 4. Call Stack & Execution Model

### The Call Stack (LIFO)

JavaScript runs on a single thread using a Call Stack that executes functions in a **Last-In, First-Out (LIFO)** order. When a function is called, it is pushed onto the stack. When it finishes execution, it is popped off.

### Stack Overflow

Calling a function recursively without a termination base case fills up memory limits, throwing a `RangeError: Maximum call stack size exceeded`.

```js
function recurse() {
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

### Event Loop Phases Overview

1. **Timers Phase**: Executes callbacks from `setTimeout()` and `setInterval()`.
2. **Pending Callbacks**: Executes deferred I/O callbacks.
3. **Poll Phase**: Retrieves file and network events.
4. **Check Phase**: Executes `setImmediate()` callbacks.
5. **Close Callbacks**: Executes close handlers (e.g., `socket.on('close')`).

---

### `setTimeout(fn, 0)` vs `setImmediate()`

- `setTimeout(fn, 0)` runs in the **Timers Phase**.
- `setImmediate(fn)` runs in the **Check Phase**.
- Inside I/O callbacks (like `fs.readFile`), the Poll phase completes first, so `setImmediate()` **always executes before** `setTimeout(fn, 0)`.

```js
const fs = require("fs");

fs.readFile(__filename, () => {
    setTimeout(() => console.log("Timeout"), 0);
    setImmediate(() => console.log("Immediate"));
});
// Output:
// Immediate
// Timeout
```
