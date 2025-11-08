// rooms.js — Manages rooms and users

const colors = ["#e74c3c", "#3498db", "#2ecc71", "#f1c40f", "#9b59b6", "#1abc9c"];
let colorIndex = 0;

const rooms = {};

export function createRoom(id) {
  if (!rooms[id]) {
    rooms[id] = { users: [] };
  }
  return rooms[id];
}

export function addUser(room, id) {
  const color = colors[colorIndex++ % colors.length];
  const user = { id, name: `User-${id.slice(0, 4)}`, color };
  room.users.push(user);
  return user;
}

export function removeUser(room, id) {
  room.users = room.users.filter((u) => u.id !== id);
}

export function getUsers(room) {
  return room.users;
}
