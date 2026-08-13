import process from "node:process";
import fs from "node:fs/promises";
import path from "node:path";

const source = process.argv[2];
const destination = process.argv[3];

async function validatePaths() {
    try {
        if (source) {
            await fs.access(path.join(source));
        }
        if (destination) {
            await fs.access(path.join(destination));
        }
    } catch (err) {
        const msg = err instanceof Error ? err.message : "Unknown Error";
        console.error(msg);
    }
}

validatePaths();
