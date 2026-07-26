# File Organizer CLI

A command-line file organization utility built with Node.js and TypeScript that automatically sorts files into categorized subfolders based on file extensions.

---

## How to Run the Project

### Step 1: Install Dependencies

Install all required Node.js dependencies:

```bash
npm install
```

### Step 2: Create the Target Directory

Generate the `Organized` folder automatically by running:

```bash
npm run setup
```

_(Alternatively, you can manually create a folder named `Organized` inside the project root directory.)_

### Step 3: Add Files to Sort

Place or copy all unsorted files and folders (e.g., images, videos, PDFs, zip archives, audio, apks) inside the `Organized` folder.

### Step 4: Execute the File Organizer

Run the organize script:

```bash
npm run organize
```

The script will scan the `Organized` folder and automatically categorize your files into subfolders (`Images`, `Videos`, `Audio`, `Documents`, `Archives`, `Apps`, `Other`).

---

## Organizing Custom System Folders (e.g., Downloads or Desktop)

If you prefer to organize a folder directly on your system (such as your `Downloads` directory) without copy-pasting files into the project:

1. Open `src/index.ts`.
2. Locate the `ROOT_DIR` constant at the top of the file:

    ```ts
    // Default (Project Root Organized folder)
    // const ROOT_DIR: string = path.join(process.cwd(), "Organized");

    // Custom System Path Example (Windows Downloads folder):
    const ROOT_DIR: string = "C:/Users/YourUsername/Downloads";
    ```

3. Save the file and run:

```bash
    npm run organize
```

---

## Project Structure

```text
file-sorting/
├── Organized/       # Default target folder for unorganized files
├── src/
│   └── index.ts     # Main file sorting logic
├── tsconfig.json    # TypeScript compiler configuration
├── package.json
├── package-lock.json
└── README.md
```

---

## Practiced Concepts

### 1. Asynchronous File System Operations (`node:fs/promises`)

- Scanning target folders recursively using `fs.readdir()` with `withFileTypes: true` to distinguish files from subdirectories.
- Creating category directories automatically using `fs.mkdir()` with `{ recursive: true }`.
- Moving files into categorized folders asynchronously using `fs.rename()`.
- Checking path availability with `fs.access()` and removing empty processed directories with `fs.rmdir()`.

### 2. Path Manipulation & Conflict Resolution (`node:path`)

- Extracting extensions using `path.extname()` and parsing file metadata with `path.parse()`.
- Safe cross-platform path construction using `path.join()`.
- Implementing duplicate name handling to append collision numbers (e.g. `file (1).png`) and prevent accidental file overwrites.

### 3. TypeScript Type System & Data Structures

- Defining strongly typed extension maps using `Record<string, string[]>`.
- Typing async return signatures with `Promise<void>` and `Promise<string>`.
- Type narrowing inside error handling (`err instanceof Error`).

### 4. CLI Styling & Output Formatting (`node:util`)

- Formatting terminal status logs using Node.js built-in `styleText()` utility.
- Displaying clear visual indicators for file movements, directory cleanups, and completion status.

---

## Author

**_Kunal Sambyal_**
