# File Organizer CLI

A command-line file organization utility built with Node.js and TypeScript that automatically sorts files into categorized subfolders based on file extensions.

---

## How to Run the Project

### Step 1: Install Dependencies

Install all required Node.js dependencies:

```bash
npm install
```

### Step 2: Create Default Target Directory

Generate the `Organized` folder automatically by running:

```bash
npm run setup
```

_(Alternatively, you can manually create a folder named `Organized` inside the project root directory.)_

### Step 3: Add Files to Sort

Place or copy all unsorted files and folders (e.g., images, videos, PDFs, zip archives, audio, apks) inside the `Organized` folder.

### Step 4: Execute the File Organizer

Run the default organize script:

```bash
npm run organize
```

The script will scan the `Organized` folder and automatically categorize your files into subfolders (`Images`, `Videos`, `Audio`, `Documents`, `Archives`, `Apps`, `Other`).

---

## Organizing Custom System Folders via CLI Arguments (`process.argv`)

You can pass any custom directory path on your system directly as a command-line argument without editing any source code or copy-pasting files:

### Syntax

```bash
npm run organize "<PATH_TO_YOUR_DIRECTORY>"
```

### Examples

#### Windows Example

```bash
npm run organize "D:\Media\"
```

#### System Downloads Example

```bash
npm run organize "C:\Users\YourUsername\Downloads"
```

> **How it works**: The application parses custom target paths passed via `process.argv[2]`. If no CLI path argument is supplied, it defaults to the `./Organized` directory in the project root.

---

## Project Structure

```text
file-sorting/
├── Organized/       # Default target folder for unorganized files
├── src/
│   └── index.ts     # Main file sorting logic (reads process.argv[2])
├── tsconfig.json    # TypeScript compiler configuration
├── package.json
├── package-lock.json
└── README.md
```

---

## Practiced Concepts

### 1. Process Control & CLI Arguments (`node:process`)

- Accessing dynamic target paths from command-line arguments using `process.argv[2]`.
- Falling back to `process.cwd()` when no custom directory is specified.

### 2. Asynchronous File System Operations (`node:fs/promises`)

- Scanning target folders recursively using `fs.readdir()` with `withFileTypes: true` to distinguish files from subdirectories.
- Creating category directories automatically using `fs.mkdir()` with `{ recursive: true }`.
- Moving files into categorized folders asynchronously using `fs.rename()`.
- Checking path availability with `fs.access()` and removing empty processed directories with `fs.rmdir()`.

### 3. Path Manipulation & Conflict Resolution (`node:path`)

- Resolving absolute system paths using `path.resolve()`.
- Extracting extensions using `path.extname()` and parsing file metadata with `path.parse()`.
- Implementing duplicate name handling to append collision numbers (e.g. `file (1).png`) to prevent file overwrites.

### 4. TypeScript Type System & Data Structures

- Defining strongly typed extension maps using `Record<string, string[]>`.
- Typing async return signatures with `Promise<void>` and `Promise<string>`.
- Type narrowing inside error handling (`err instanceof Error`).

### 5. CLI Styling & Output Formatting (`node:util`)

- Formatting terminal status logs using Node.js built-in `styleText()` utility.
- Displaying clear visual indicators for file movements, directory cleanups, and completion status.

---

## Author

**_Kunal Sambyal_**
