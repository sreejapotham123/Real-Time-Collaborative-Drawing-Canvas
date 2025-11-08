// server.js — Node.js + Express + Socket.io backend

import express from "express";
import http from "http";
import { Server } from "socket.io";
import { createRoom, addUser, removeUser, getUsers } from "./rooms.js";
import { DrawingState } from "./drawing-state.js";

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(express.static("client"));

const room = createRoom("main");
const state = new DrawingState();

io.on("connection", (socket) => {
  const user = addUser(room, socket.id);
  io.emit("userList", getUsers(room));

  // Send existing canvas data
  socket.emit("initCanvas", state.getAll());

  // Handle draw events
  socket.on("draw", (stroke) => {
    state.addStroke(stroke);
    socket.broadcast.emit("draw", stroke);
  });

  // Handle undo/redo
  socket.on("undo", () => {
    const undone = state.undo();
    io.emit("updateCanvas", state.getAll());
  });

  socket.on("redo", () => {
    state.redo();
    io.emit("updateCanvas", state.getAll());
  });

  // Disconnect
  socket.on("disconnect", () => {
    removeUser(room, socket.id);
    io.emit("userList", getUsers(room));
  });
});

server.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
