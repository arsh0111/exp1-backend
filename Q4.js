
// Q4: Reading into a file asynchronously and writing code for handling error if file not found to read.

const fs = require("fs");

fs.readFile("sample.txt", "utf8", (err, data) => {
    if (err) {
        console.error("Error reading file:", err.message);
        return;
    }
    console.log("File content:", data);
});
