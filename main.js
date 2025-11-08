// main.js — initializes the collaborative canvas app

import { initCanvas } from "canvas.js";
import { connectWebSocket } from "websocket.js";

window.addEventListener("DOMContentLoaded", async () => {
  const socket = connectWebSocket();

  initCanvas(socket);

  // Show online users
  socket.on("userList", (users) => {
    const userList = document.getElementById("users");
    userList.innerHTML = "";
    users.forEach((u) => {
      const li = document.createElement("li");
      li.textContent = `${u.name} (${u.color})`;
      li.style.color = u.color;
      userList.appendChild(li);
    });
  });
});
