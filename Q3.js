
// Q3: Writing to the server using request-response statements as a callback in createServer()

const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.write("Hello! This is a response from the server.");
    res.end();
});

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
