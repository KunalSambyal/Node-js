import { styleText } from "node:util";
import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const EXTENSION_MAP: Record<string, string[]> = {
    Apps: [".apk"],
    Audio: [".mp3", ".m4a"],
    Videos: [".mp4", ".mkv", ".mov"],
    Archives: [".zip", ".rar", ".7z", ".tar"],
    Images: [".jpg", ".jpeg", ".png", ".gif", ".svg", ".webp", ".ico", ".heic"],
    Documents: [
        ".pdf",
        ".doc",
        ".docx",
        ".txt",
        ".xls",
        ".xlsx",
        ".ppt",
        ".pptx",
        ".md",
    ],
    Code: [".py", ".cpp", ".c", ".js", ".ts", ".css", ".html"],
};

const targetPath = process.argv[2];
const ROOT_DIR: string = targetPath
    ? path.resolve(targetPath)
    : path.join(process.cwd(), "Organized");

function getCategory(extension: string): string {
    const lowerExt = extension.toLowerCase();
    for (const [folder, ext] of Object.entries(EXTENSION_MAP)) {
        if (ext.includes(lowerExt)) {
            return folder;
        }
    }
    return "Other";
}

async function getUniquePath(dest: string): Promise<string> {
    let finalPath = dest;
    let count = 1;
    const { dir, name, ext } = path.parse(dest);

    while (true) {
        try {
            await fs.access(finalPath);
            finalPath = path.join(dir, `${name} (${count})${ext}`);
            count++;
        } catch {
            return finalPath;
        }
    }
}

async function organizeFolder(currentDir: string): Promise<void> {
    const entries = await fs.readdir(currentDir, { withFileTypes: true });

    for (const entry of entries) {
        const entryPath = path.join(currentDir, entry.name);

        if (entry.isDirectory()) {
            if (
                currentDir === ROOT_DIR &&
                (entry.name in EXTENSION_MAP || entry.name === "Other")
            ) {
                continue;
            }
            await organizeFolder(entryPath);
            continue;
        }

        const extension = path.extname(entry.name);
        const category = getCategory(extension);
        const categoryDir = path.join(ROOT_DIR, category);

        await fs.mkdir(categoryDir, { recursive: true });

        const destination = await getUniquePath(
            path.join(categoryDir, entry.name),
        );
        await fs.rename(entryPath, destination);

        console.log(styleText("cyan", `${entry.name} -> ${category}`));
    }

    if (currentDir !== ROOT_DIR) {
        const remaining = await fs.readdir(currentDir);
        if (remaining.length === 0) {
            await fs.rmdir(currentDir);
            console.log(
                styleText(
                    "yellow",
                    `Removed folder: ${path.basename(currentDir)}`,
                ),
            );
        }
    }
}

organizeFolder(ROOT_DIR)
    .then(() => {
        console.log(styleText("green", "Organization completed!"));
    })
    .catch((err: unknown) => {
        console.log(styleText("redBright", `Error: ${err}`));
    });
