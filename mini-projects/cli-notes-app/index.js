// The process object provides information about, and control over, the current Node.js process.

const process = require("node:process");
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data.json");
const argvs = process.argv;

// Helper Utilities
function helpMenu() {
    console.log("=== CLI Note App Help ===");
    console.log("'add <note text>' to add a new note");
    console.log("'show' to list all notes");
    console.log("'clear' to clear all notes");
    console.log("'remove <index>' to remove a specific note");
    console.log("==========================");
}

function isNoteEmpty(notes) {
    return notes.length === 0;
}

function doesNoteExist(oldNotes, newNote) {
    return oldNotes.some((note) => newNote === note);
}

// ===============================================================================
// SECTION 1: ORIGINAL CALLBACK-BASED APPROACH
// ===============================================================================

function showNotes(notesData) {
    console.table(notesData.notes);
}

function writeNoteData(data) {
    fs.writeFile(filePath, data, "utf-8", (err) => {
        if (err) {
            console.error("Error writing data: ", err);
            process.exit(1);
        }
    });
}

function addNote(notesData) {
    const inputNote = argvs.slice(3);
    if (isNoteEmpty(inputNote)) {
        console.error("Empty note!");
        process.exit(1);
    }

    const inputNoteFormatted = String(inputNote.join(" ").trim());

    if (doesNoteExist(notesData.notes, inputNoteFormatted)) {
        console.error("Note already exists!");
        process.exit(1);
    }

    notesData.notes.push(inputNoteFormatted);
    const newData = JSON.stringify(notesData, null, 2);
    writeNoteData(newData);
}

function clearAllNotes(notesData) {
    notesData.notes = [];
    const newData = JSON.stringify(notesData, null, 2);
    writeNoteData(newData);
}

function removeNote(oldData) {
    if (isNoteEmpty(oldData.notes)) {
        console.error("No notes to remove!");
        process.exit(1);
    }
    const key = Number(argvs[3]);

    if (isNaN(key) || key < 0 || key >= oldData.notes.length) {
        console.error("Invalid index!");
        process.exit(1);
    }
    oldData.notes.splice(key, 1);
    const newData = JSON.stringify(oldData, null, 2);
    writeNoteData(newData);
}

function mainCallback(notesData) {
    const operation = argvs[2];
    if (operation === "show") {
        showNotes(notesData);
    } else if (operation === "add") {
        addNote(notesData);
        console.log("Note added!");
    } else if (operation === "clear") {
        clearAllNotes(notesData);
        console.log("All notes cleared!");
    } else if (operation === "remove") {
        removeNote(notesData);
    } else if (operation === "help") {
        helpMenu();
    } else {
        helpMenu();
    }
}

// Entry point for callback version:
fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
        console.error("Error reading data: ", err);
        process.exit(1);
    }
    const oldNotesData = JSON.parse(data);
    mainCallback(oldNotesData);
});
