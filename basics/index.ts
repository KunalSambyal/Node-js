/**
 * ============================================================================
 * NODE.JS BASICS & CORE MODULES (TYPESCRIPT)
 * ============================================================================
 * Comprehensive hands-on guide covering core Node.js modules and architecture:
 * 1. Global Objects (`global`, `process`, `__dirname`, `__filename`, `Buffer`, `console`)
 * 2. Path Manipulation (`node:path`)
 * 3. Operating System Module (`node:os`)
 * 4. Cryptography Module (`node:crypto`)
 * 5. URL & Query Parameters (`node:url`)
 * 6. Event Emitter Pattern (`node:events`)
 * 7. Node.js Streams & Pipelines (`node:stream`)
 * 8. File System Operations (`node:fs` - Sync vs Async & JSON parsing)
 * 9. Array Higher-Order Methods (`map`, `filter`, `find`, `some`, `every`, `reduce`)
 * 10. Call Stack & Stack Overflow Concept
 * 11. Node.js Event Loop Priority & Task Execution Order
 * 12. CLI User Input Handling (`node:readline` module)
 * ============================================================================
 */

import crypto from "node:crypto";
import EventEmitter from "node:events";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { Readable, Transform, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

// Deriving __dirname and __filename in ES Module scope
const __filename: string = fileURLToPath(import.meta.url);
const __dirname: string = path.dirname(__filename);

// Global Augmentation for Custom Global Property
declare global {
    // eslint-disable-next-line no-var
    var appName: string | undefined;
}

// ----------------------------------------------------------------------------
// 1. GLOBAL OBJECTS IN NODE.JS
// ----------------------------------------------------------------------------
console.log("=== 1. GLOBAL OBJECTS IN NODE.JS ===");

// --- A. global Object ---
// `global` is the top-level global namespace in Node.js (equivalent to `window` in browsers).
globalThis.appName = "Node.js Basics Master Demo";
console.log("globalThis.appName:", globalThis.appName);

// --- B. process Object ---
// `process` provides information and control over the running Node.js process.
console.log("process.version:", process.version); // Node.js version
console.log("process.platform:", process.platform); // OS platform ('win32', 'darwin', 'linux')
console.log("process.pid:", process.pid); // Current Process ID
console.log("process.cwd():", process.cwd()); // Current Working Directory

// --- C. Module-Scoped Globals (__dirname & __filename) ---
console.log("__dirname:", __dirname); // Absolute folder path
console.log("__filename:", __filename); // Absolute file path

// --- D. Buffer Class ---
// `Buffer` is a built-in global used to handle raw binary data streams in memory.
const buf: Buffer = Buffer.from("Hello Node.js", "utf-8");
console.log("Buffer Raw Binary:", buf);
console.log("Buffer Decoded String:", buf.toString("utf-8"));

// --- E. console Object ---
// Console utilities for logging, benchmarking, and tabular display.
interface ConceptTableEntry {
    concept: string;
    description: string;
}

console.time("ExecutionTimer");
const conceptTable: ConceptTableEntry[] = [
    { concept: "global", description: "Root global scope object" },
    { concept: "process", description: "Process metadata & env variables" },
    { concept: "Buffer", description: "Binary data manipulation in memory" },
];
console.table(conceptTable);
console.timeEnd("ExecutionTimer");

// ----------------------------------------------------------------------------
// 2. PATH MANIPULATION MODULE (node:path)
// ----------------------------------------------------------------------------
console.log("\n=== 2. PATH MODULE ===");
// Constructing absolute path safely across operating systems
const filePath: string = path.join(process.cwd(), "data.json");
console.log("Data File Path:", filePath);
console.log("File Extension:", path.extname(filePath));
console.log("Base Name:", path.basename(filePath));

// ----------------------------------------------------------------------------
// 3. OPERATING SYSTEM MODULE (node:os)
// ----------------------------------------------------------------------------
console.log("\n=== 3. OPERATING SYSTEM (OS) MODULE ===");

function demonstrateOSModule(): void {
    console.log("OS Platform:", os.platform());
    console.log("OS Architecture:", os.arch());
    console.log("OS Type:", os.type());
    console.log("OS Release:", os.release());
    console.log("Home Directory:", os.homedir());
    console.log("Temp Directory:", os.tmpdir());
    console.log("Host Name:", os.hostname());

    const cpus = os.cpus();
    console.log("CPU Cores Count:", cpus.length);
    if (cpus.length > 0 && cpus[0]) {
        console.log(
            "First CPU Model:",
            cpus[0].model,
            "@",
            cpus[0].speed,
            "MHz",
        );
    }

    const totalMemGB = (os.totalmem() / (1024 * 1024 * 1024)).toFixed(2);
    const freeMemGB = (os.freemem() / (1024 * 1024 * 1024)).toFixed(2);
    console.log(`Memory: Free ${freeMemGB} GB / Total ${totalMemGB} GB`);
}
demonstrateOSModule();

// ----------------------------------------------------------------------------
// 4. CRYPTOGRAPHY MODULE (node:crypto)
// ----------------------------------------------------------------------------
console.log("\n=== 4. CRYPTOGRAPHY (CRYPTO) MODULE ===");

function demonstrateCryptoModule(): void {
    // 1. UUID Generation
    const requestId: string = crypto.randomUUID();
    console.log("Generated randomUUID:", requestId);

    // 2. Random Bytes Generation (Tokens, Secrets)
    const resetToken: string = crypto.randomBytes(16).toString("hex");
    console.log("Generated 32-char Random Token:", resetToken);

    // 3. One-Way SHA-256 Hashing
    const textToHash = "hello node";
    const sha256Hash: string = crypto
        .createHash("sha256")
        .update(textToHash)
        .digest("hex");
    console.log("SHA-256 Hash of 'hello node':", sha256Hash);

    // 4. HMAC Signed Token Verification
    const secret = "my-super-secret-key";
    const message = "user_id=101&role=admin";

    const signature: string = crypto
        .createHmac("sha256", secret)
        .update(message)
        .digest("hex");
    console.log("HMAC Signature:", signature);

    const verificationHash: string = crypto
        .createHmac("sha256", secret)
        .update(message)
        .digest("hex");
    console.log("HMAC Verification Match:", signature === verificationHash);
}
demonstrateCryptoModule();

// ----------------------------------------------------------------------------
// 5. URL & QUERY PARAMETERS MODULE (node:url)
// ----------------------------------------------------------------------------
console.log("\n=== 5. URL & QUERY PARAMETERS MODULE ===");

function demonstrateUrlModule(): void {
    const rawUrl = "https://api.example.com/users?page=2&limit=10&sort=latest";
    const parsedUrl = new URL(rawUrl);

    console.log("Protocol:", parsedUrl.protocol);
    console.log("Hostname:", parsedUrl.hostname);
    console.log("Pathname:", parsedUrl.pathname);
    console.log("Search Query:", parsedUrl.search);

    // Extracting query parameters
    const page = parsedUrl.searchParams.get("page");
    const limit = parsedUrl.searchParams.get("limit");
    console.log(`Page: ${page}, Limit: ${limit}`);

    // Modifying query parameters
    parsedUrl.searchParams.set("page", "5");
    parsedUrl.searchParams.set("sort", "oldest");
    console.log("Updated URL:", parsedUrl.href);

    // Generating URL Query String
    const customParams = new URLSearchParams({
        search: "node.js typescript",
        page: "1",
        limit: "20",
    });
    console.log("Encoded Query String:", customParams.toString());
}
demonstrateUrlModule();

// ----------------------------------------------------------------------------
// 6. EVENT EMITTER PATTERN (node:events)
// ----------------------------------------------------------------------------
console.log("\n=== 6. EVENT EMITTER MODULE ===");

interface UserRegisteredPayload {
    id: number;
    email: string;
}

const appEvents = new EventEmitter();

// Listener 1: Send Welcome Email
appEvents.on("user:registered", (user: UserRegisteredPayload) => {
    console.log(
        `[Event: user:registered] Sending welcome email to ${user.email}`,
    );
});

// Listener 2: Log Registration Event
appEvents.on("user:registered", (user: UserRegisteredPayload) => {
    console.log(
        `[Event: user:registered] User ID ${user.id} logged to database`,
    );
});

// One-time listener
appEvents.once("app:initialized", () => {
    console.log(
        "[Event: app:initialized] Application startup event triggered once",
    );
});

appEvents.emit("app:initialized");
appEvents.emit("app:initialized"); // Will not trigger second time

appEvents.emit("user:registered", { id: 101, email: "kunal@example.com" });

// ----------------------------------------------------------------------------
// 7. NODE.JS STREAMS & PIPELINES (node:stream)
// ----------------------------------------------------------------------------
console.log("\n=== 7. NODE.JS STREAMS & PIPELINES ===");

async function demonstrateStreams(): Promise<void> {
    const readableStream = Readable.from([
        "learning ",
        "node.js ",
        "streams ",
        "and ",
        "pipelines",
    ]);

    const uppercaseTransform = new Transform({
        transform(chunk: Buffer | string, _encoding: BufferEncoding, callback) {
            const text = chunk.toString();
            callback(null, text.toUpperCase());
        },
    });

    const writableStream = new Writable({
        write(chunk: Buffer | string, _encoding: BufferEncoding, callback) {
            console.log("[Stream Chunk Received]:", chunk.toString());
            callback();
        },
    });

    try {
        await pipeline(readableStream, uppercaseTransform, writableStream);
        console.log("[Stream Pipeline]: Completed successfully!");
    } catch (err) {
        if (err instanceof Error) {
            console.error("[Stream Pipeline Error]:", err.message);
        }
    }
}

// Executing Streams async demo
await demonstrateStreams();

// ----------------------------------------------------------------------------
// 8. FILE SYSTEM OPERATIONS (fs) & DATA MANIPULATION
// ----------------------------------------------------------------------------
console.log("\n=== 8. FILE SYSTEM (FS) OPERATIONS ===");

interface UserRecord {
    id: number;
    name: string;
    date: string;
    role: string;
    company: string;
}

interface DataFile {
    users: UserRecord[];
}

// --- Synchronous Reading (Blocks main thread until completion) ---
try {
    const dataSync: string = fs.readFileSync(filePath, "utf-8");
    console.log("[Sync] Read successfully. Length:", dataSync.length, "bytes");
} catch (err) {
    if (err instanceof Error) {
        console.error("[Sync] Error reading file:", err.message);
    }
}

// --- Asynchronous Reading (Non-blocking file operation) ---
fs.readFile(
    filePath,
    "utf-8",
    (err: NodeJS.ErrnoException | null, data: string) => {
        if (err) {
            console.error("[Async] Read Error:", err);
            return;
        }
        const parsedData: DataFile = JSON.parse(data);
        const users: UserRecord[] = parsedData.users;
        console.log(
            `[Async] Read complete. Total users loaded: ${users.length}`,
        );
    },
);

// ----------------------------------------------------------------------------
// 9. ARRAY HIGHER-ORDER METHODS (map, filter, find, some, every, reduce)
// ----------------------------------------------------------------------------
console.log("\n=== 9. ARRAY HIGHER-ORDER METHODS ===");

interface SampleUser {
    id: number;
    name: string;
    role: string;
    active: boolean;
    salary: number;
}

type NullableSampleUser = SampleUser | null | undefined;

const sampleUsers: NullableSampleUser[] = [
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
function isNonNullUser(user: NullableSampleUser): user is SampleUser {
    return Boolean(user);
}

const validUsers: SampleUser[] = sampleUsers.filter(isNonNullUser);
console.log("filter(Boolean) - Valid Users Count:", validUsers.length);

const activeUsers: SampleUser[] = validUsers.filter(
    (user: SampleUser) => user.active === true,
);
console.log(
    "filter() - Active Users:",
    activeUsers.map((u: SampleUser) => u.name),
);

// --- B. map() ---
const userSummaries: string[] = validUsers.map(
    (user: SampleUser) => `${user.name} (${user.role})`,
);
console.log("map() - Summaries:", userSummaries);

// --- C. find() ---
const targetUser: SampleUser | undefined = validUsers.find(
    (user: SampleUser) => user.id === 3,
);
console.log(
    "find() - User ID 3:",
    targetUser?.name,
    "| Role:",
    targetUser?.role,
);

// --- D. some() ---
const hasDevOps: boolean = validUsers.some(
    (user: SampleUser) => user.role === "DevOps Engineer",
);
console.log("some() - Is there any DevOps Engineer?", hasDevOps);

// --- E. every() ---
const allHaveSalaries: boolean = validUsers.every(
    (user: SampleUser) => user.salary > 50000,
);
console.log("every() - Do all users earn more than 50k?", allHaveSalaries);

// --- F. reduce() ---
const totalSalary: number = validUsers.reduce(
    (accumulator: number, user: SampleUser) => accumulator + user.salary,
    0,
);
console.log("reduce() - Total Salary Expense:", totalSalary);

// ----------------------------------------------------------------------------
// 10. CALL STACK & STACK OVERFLOW (RECURSION)
// ----------------------------------------------------------------------------
function demonstrateStackOverflow(): void {
    // Uncommenting the call below will throw: "RangeError: Maximum call stack size exceeded"
    // demonstrateStackOverflow();
}
demonstrateStackOverflow();

// ----------------------------------------------------------------------------
// 11. EVENT LOOP & TASK QUEUES EXECUTION ORDER
// ----------------------------------------------------------------------------
console.log("\n=== 10. EVENT LOOP PRIORITY DEMONSTRATION ===");
console.log("[Sync] 1. Synchronous start");

setTimeout(() => {
    console.log("[Macrotask - Timers] 6. setTimeout 0ms callback");
}, 0);

setImmediate(() => {
    console.log("[Macrotask - Check] 7. setImmediate callback");
});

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

process.nextTick(() => {
    console.log("[Microtask - nextTick] 2. process.nextTick 1");
});

console.log("[Sync] Synchronous end");

// ----------------------------------------------------------------------------
// 12. USER INPUT HANDLING WITH READLINE MODULE (TYPED HELPER)
// ----------------------------------------------------------------------------
export function createReadlineInterface(): readline.Interface {
    return readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
}
