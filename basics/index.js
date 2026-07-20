/**
 * ============================================================================
 * NODE.JS BASICS
 * ============================================================================
 * Practical guide covering core Node.js concepts:
 * 1. Global Objects (`global`, `process`, `__dirname`, `__filename`, `Buffer`, `console`)
 * 2. Module Importing & Core Modules (CommonJS vs ES Modules)
 * 3. Path Manipulation (`path`)
 * 4. File System Operations (`fs` - Sync vs Async & JSON parsing)
 * 5. Array Higher-Order Methods (`map`, `filter`, `find`, `some`, `every`, `reduce`)
 * 6. Call Stack & Stack Overflow Concept
 * 7. Node.js Event Loop Priority & Task Execution Order
 * 8. CLI User Input Handling (`readline` module)
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. GLOBAL OBJECTS IN NODE.JS
// ----------------------------------------------------------------------------
console.log("=== 1. GLOBAL OBJECTS IN NODE.JS ===");

// --- A. global Object ---
// `global` is the top-level global namespace in Node.js (equivalent to `window` in browsers).
global.appName = "Node.js Basics Master Demo";
console.log("global.appName:", global.appName); // Available globally without requiring

// --- B. process Object ---
// `process` provides information and control over the running Node.js process.
console.log("process.version:", process.version);     // Node.js version
console.log("process.platform:", process.platform);   // OS platform ('win32', 'darwin', 'linux')
console.log("process.pid:", process.pid);             // Current Process ID
console.log("process.cwd():", process.cwd());         // Current Working Directory

// --- C. Module-Scoped Globals (__dirname & __filename) ---
console.log("__dirname:", __dirname);                 // Absolute folder path
console.log("__filename:", __filename);               // Absolute file path

// --- D. Buffer Class ---
// `Buffer` is a built-in global used to handle raw binary data streams in memory.
const buf = Buffer.from("Hello Node.js", "utf-8");
console.log("Buffer Raw Binary:", buf);
console.log("Buffer Decoded String:", buf.toString("utf-8"));

// --- E. console Object ---
// Console utilities for logging, benchmarking, and tabular display.
console.time("ExecutionTimer");
console.table([
    { concept: "global", description: "Root global scope object" },
    { concept: "process", description: "Process metadata & env variables" },
    { concept: "Buffer", description: "Binary data manipulation in memory" }
]);
console.timeEnd("ExecutionTimer");

// ----------------------------------------------------------------------------
// 2. MODULE IMPORTING & CORE MODULES
// ----------------------------------------------------------------------------
const fs = require("fs");
const path = require("path");
const readline = require("readline");

console.log("\n=== 2. PATH & ENVIRONMENT UTILITIES ===");
// Constructing absolute path safely across operating systems
const filePath = path.join(__dirname, "data.json");
console.log("Data File Path:", filePath);

// ----------------------------------------------------------------------------
// 3. FILE SYSTEM OPERATIONS (fs) & DATA MANIPULATION
// ----------------------------------------------------------------------------
console.log("\n=== 3. FILE SYSTEM (FS) OPERATIONS ===");

// --- Synchronous Reading (Blocks the main thread until completion) ---
try {
    const dataSync = fs.readFileSync(filePath, "utf-8");
    console.log("[Sync] Read successfully. Length:", dataSync.length, "bytes");
} catch (err) {
    console.error("[Sync] Error reading file:", err.message);
}

// --- Asynchronous Reading (Non-blocking file operation) ---
fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
        console.error("[Async] Read Error:", err);
        return;
    }
    const parsedData = JSON.parse(data);
    const users = parsedData.users;
    console.log(`[Async] Read complete. Total users loaded: ${users.length}`);
});

// ----------------------------------------------------------------------------
// 4. ARRAY HIGHER-ORDER METHODS (map, filter, find, some, every, reduce)
// ----------------------------------------------------------------------------
console.log("\n=== 4. ARRAY HIGHER-ORDER METHODS ===");

const sampleUsers = [
    {
        id: 1,
        name: "Alice Johnson",
        role: "Frontend Developer",
        active: true,
        salary: 70000,
    },
    {
        id: 2,
        name: "Brian Smith",
        role: "Backend Developer",
        active: true,
        salary: 85000,
    },
    {
        id: 3,
        name: "Charlotte Lee",
        role: "UI/UX Designer",
        active: false,
        salary: 65000,
    },
    {
        id: 4,
        name: "Daniel Brown",
        role: "DevOps Engineer",
        active: true,
        salary: 90000,
    },
    null,
    undefined,
];

// --- A. filter() ---
// Creates a new array with elements that pass the test condition.
// Example 1: Removing falsy values (null, undefined, "", 0, false) using filter(Boolean)
const validUsers = sampleUsers.filter(Boolean);
console.log("filter(Boolean) - Valid Users Count:", validUsers.length);

// Example 2: Filtering active users only
const activeUsers = validUsers.filter((user) => user.active === true);
console.log(
    "filter() - Active Users:",
    activeUsers.map((u) => u.name),
);

// --- B. map() ---
// Creates a new array populated with the results of calling a function on every element.
// Example: Extracting custom user summary cards
const userSummaries = validUsers.map((user) => `${user.name} (${user.role})`);
console.log("map() - Summaries:", userSummaries);

// --- C. find() ---
// Returns the FIRST element in the array that satisfies the testing condition.
// Returns undefined if no element matches.
const targetUser = validUsers.find((user) => user.id === 3);
console.log(
    "find() - User ID 3:",
    targetUser?.name,
    "| Role:",
    targetUser?.role,
);

// --- D. some() ---
// Tests whether AT LEAST ONE element in the array passes the test. Returns boolean.
const hasDevOps = validUsers.some((user) => user.role === "DevOps Engineer");
console.log("some() - Is there any DevOps Engineer?", hasDevOps);

// --- E. every() ---
// Tests whether ALL elements in the array pass the test. Returns boolean.
const allHaveSalaries = validUsers.every((user) => user.salary > 50000);
console.log("every() - Do all users earn more than 50k?", allHaveSalaries);

// --- F. reduce() ---
// Executes a reducer function on each element, resulting in a single output value.
// Example: Calculating total salary budget
const totalSalary = validUsers.reduce(
    (accumulator, user) => accumulator + user.salary,
    0,
);
console.log("reduce() - Total Salary Expense:", totalSalary);

// ----------------------------------------------------------------------------
// 5. CALL STACK & STACK OVERFLOW (RECURSION)
// ----------------------------------------------------------------------------
// The Call Stack tracks function execution (LIFO - Last In, First Out).
// Calling a function recursively without a termination condition exceeds stack depth.

function demonstrateStackOverflow() {
    // Uncommenting the call below will throw: "RangeError: Maximum call stack size exceeded"
    // demonstrateStackOverflow();
}
demonstrateStackOverflow();

// ----------------------------------------------------------------------------
// 6. EVENT LOOP & TASK QUEUES EXECUTION ORDER
// ----------------------------------------------------------------------------
/**
 * Priority Order in Node.js Event Loop:
 * 1. Synchronous Code (Call Stack)
 * 2. process.nextTick() Queue (Highest priority microtask)
 * 3. Microtask Queue (Promises `.then()`, queueMicrotask)
 * 4. Macrotasks / Timers & Check queues (setTimeout, setImmediate)
 */

console.log("\n=== 5. EVENT LOOP PRIORITY DEMONSTRATION ===");
console.log("[Sync] 1. Synchronous start");

// Macrotask: Timers Phase
setTimeout(() => {
    console.log("[Macrotask - Timers] 6. setTimeout 0ms callback");
}, 0);

// Macrotask: Check Phase
setImmediate(() => {
    console.log("[Macrotask - Check] 7. setImmediate callback");
});

// Microtask: Promise Queue
Promise.resolve().then(() => {
    console.log("[Microtask - Promise] 3. Promise 1 resolved");

    process.nextTick(() => {
        console.log(
            "[Microtask - nextTick] 5. process.nextTick inside Promise",
        );
    });
});

Promise.resolve().then(() => {
    console.log("[Microtask - Promise] 4. Promise 2 resolved");
});

// Highest Priority Microtask: process.nextTick Queue
process.nextTick(() => {
    console.log("[Microtask - nextTick] 2. process.nextTick 1");
});

console.log("[Sync] Synchronous end");

// ----------------------------------------------------------------------------
// 7. USER INPUT HANDLING WITH READLINE MODULE
// ----------------------------------------------------------------------------
/**
 * Node.js `readline` module enables reading input stream line-by-line from process.stdin.
 * Uncomment the section below to run interactive CLI prompt.
 */
/*
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

rl.question("Enter your name: ", (name) => {
    console.log(`Hello, ${name}! Welcome to Node.js.`);
    rl.close();
});
*/
