const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", (username) => {
    socket.username = username;
    io.emit("systemMessage", `${username} joined the chat`);
  });

  socket.on("chatMessage", (msg) => {
    io.emit("chatMessage", {
      username: socket.username,
      message: msg,
      id: socket.id
    });
  });

  socket.on("disconnect", () => {
    if (socket.username) {
      io.emit("systemMessage", `${socket.username} left the chat`);
    }
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});