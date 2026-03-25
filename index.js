// 1. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade)

// const fs = require("node:fs");
// const dataFile = fs.createReadStream("big.txt");

// dataFile.on("data", (chunk) => {
//   console.log(chunk.toString());
// });
//////////////////////////////////////////!

//! 2. Use readable and writable streams to copy content from one file to another. (0.5 Grade)

// const fs = require("node:fs");
// const readStream = fs.createReadStream("big.txt");
// const writeStream = fs.createWriteStream("copy.txt");
// readStream.pipe(writeStream);

// //? 3 Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)
// {
//   const fs = require("node:fs");
//   const zlib = require("node:zlib");
//   const readStream = fs.createReadStream("big.txt");
//   const writeStream = fs.createWriteStream("copy.txt.gz");
//   readStream.pipe(zlib.createGzip()).pipe(writeStream);
// }

// const http = require("node:http");
// let users = [];
// let id = 0;
// const server = http.createServer((req, res) => {
//   let body = "";
//   let { url, method } = req;
//   if (url == "/user" && method == "GET") {
//     res.writeHead(200, { "Content-Type": "application/json" });
//     res.end(JSON.stringify(users));
//   } else if (url == "/user" && method == "POST") {
//     let user = "";
//     req.on("data", (chunk) => {
//       body += chunk.toString();
//     });
//     req.on("end", () => {
//       let { name, email, password } = JSON.parse(body);
//       console.log(name);

//       for (let i = 0; i < users.length; i++) {
//         if (users[i].email == user.email) {
//           res.writeHead(400, { "Content-Type": "application/json" });
//           res.end(JSON.stringify({ message: "User already exists" }));
//           return;
//         }
//       }
//       if (name && email && password) {
//         id++;
//         user.id = id;
//         users.push({ id, name, email, password });
//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ message: "User added successfully" }));
//       } else {
//         res.writeHead(400, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ message: "Invalid user data" }));
//       }
//     });
//   } else if (url.startsWith("/user/") && method == "GET") {
//     const id = url.split("/")[2];
//     console.log(id);

//     const user = users.find((user) => user.id == id);
//     if (!user) {
//       res.writeHead(404, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({ message: "User not found" }));
//       return;
//     } else {
//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(JSON.stringify(user));
//     }
//   } else if (url.startsWith("/user/") && method == "DELETE") {
//     const id = url.split("/")[2];
//     const userIndex = users.findIndex((user) => user.id == id);
//     if (userIndex == -1) {
//       res.writeHead(404, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({ message: "User not found" }));
//       return;
//     } else {
//       users.splice(userIndex, 1);
//       res.writeHead(200, { "Content-Type": "application/json" });
//       res.end(JSON.stringify({ message: "User deleted successfully" }));
//     }
//   } else if (url.startsWith("/user/") && method == "PUT") {
//     const id = url.split("/")[2];
//     const userData = users.find((user) => user.id == id);
//     req.on("data", (chunk) => {
//       editData = JSON.parse(chunk);
//     });

//     req.on("end", () => {
//       if (!userData) {
//         res.writeHead(404, { "Content-Type": "application/json" });
//         res.end(JSON.stringify({ message: "User not found" }));
//       } else {
//         let { name, email, password } = editData;
//         if (name) {
//           userData.name = name;
//         }
//         if (email) {
//           userData.email = email;
//         }
//         if (password) {
//           userData.password = password;
//         }
//         res.writeHead(200, { "Content-Type": "application/json" });
//         res.end(JSON.stringify(userData));
//       }
//     });
//   }
// });

// server.listen(3000, () => {
//   console.log("Server is running on port 3000");
// });
//////////////////////////////////////////!

// 1. What is the Node.js Event Loop? (0.5 Grade)

// The Node.js Event Loop is a JavaScript event loop that is used to manage
// and execute callbacks and events in a non-blocking manner.
//////////////////////////////////////////!

//! 2. What is Libuv and What Role Does It Play in Node.js? (0.5 Grade)

// Libuv is a library that provides a high-performance event loop for Node.js.
// It is used to manage and execute callbacks and events in a non-blocking manner.
// Libuv is a low-level library based on the C programming language.
//////////////////////////////////////////!

// ? 3. How Does Node.js Handle Asynchronous Operations Under the Hood? (0.5 Grade)

// Node.js handles asynchronous operations using the Event Loop and libuv.
// Libuv executes I/O operations in the background (using system APIs or a thread pool)
// and once completed, the Event Loop processes the callbacks in a non - blocking manner.
//////////////////////////////////////////!

// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop in Node.js? (0.5 Grade)

// The Call Stack is a stack of functions that are currently being executed.
// The Event Queue is a queue of callbacks that are waiting to be executed.
// The Event Loop is a loop that processes callbacks from the Event Queue in a non-blocking manner.
//////////////////////////////////////////!

// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size? (0.5 Grade)

// The Node.js Thread Pool is a pool of worker threads that are used to execute I/O operations in the background.
// The Thread Pool size can be set using the NODE_OPTIONS environment variable.
// built a virtual thread pool to handle I/O operations in the background

//////////////////////////////////////////!
// 6. How Does Node.js Handle Blocking and Non - Blocking Code Execution ? (0.5 Grade)

// Node.js executes blocking code synchronously on the Call Stack, while non-blocking code is handled asynchronously using libuv and the Event Loop without stopping the program.
