# CLI Notes Application

A command-line notes manager built with Node.js that demonstrates command-line argument parsing, file persistence, process control, and array manipulation.

---

## Practiced Concepts

### 1. Process Control & Command Line Arguments (`process.argv`)

- Parsing CLI arguments using `process.argv`.
- Utilizing `argv.slice(3)` to combine multi-word arguments into formatted strings.
- Managing process execution and exit statuses using `process.exit()` and `process.exit(1)` for error conditions.

### 2. Asynchronous File I/O (`fs` & `path`)

- Reading stored notes asynchronously with `fs.readFile()`.
- Persisting updated note arrays back to disk with `fs.writeFile()`.
- Resolving cross-platform file paths using `path.join(__dirname, 'data.json')`.

### 3. Data Validation & Array Operations

- JSON parsing and serialization (`JSON.parse` and `JSON.stringify`).
- Duplicate entry checking using `Array.prototype.some()`.
- Validating array indexes and removing items with `Array.prototype.splice()`.
- Input validation to reject empty notes or invalid numeric keys.

### 4. CLI User Interface

- Outputting formatted tabular representations of notes using `console.table()`.
- Fallback menu and help system for unrecognized or missing commands.

---

## Available Commands

| Command    | Syntax                          | Description                          |
| :--------- | :------------------------------ | :----------------------------------- |
| **Show**   | `node index.js show`            | Displays all saved notes in a table. |
| **Add**    | `node index.js add <note text>` | Adds a new unique note.              |
| **Remove** | `node index.js remove <index>`  | Removes a note by its index number.  |
| **Clear**  | `node index.js clear`           | Clears all saved notes.              |
| **Help**   | `node index.js help`            | Prints out the command help menu.    |

---

## Project Structure

```text
cli-notes-app/
├── data.json        # JSON file storing notes data
├── index.js         # Main CLI application logic
├── package.json
├── package-lock.json
└── README.md
```
