// websocket.js — exposes `socket` global and helper functions
// Connects to the server and wraps socket.io events.

const socket = io(); // served by server

function joinRoom(roomId = 'main'){
  socket.emit('join', {room: roomId});
}

function sendDraw(stroke){
  // stroke: {id, userId, color, size, tool, points: [{x,y},{x,y},...]}
  socket.emit('draw', stroke);
}

function sendCursor(pos){
  socket.emit('cursor', pos);
}

function sendUndo(){ socket.emit('undo'); }
function sendRedo(){ socket.emit('redo'); }
function sendClear(){ socket.emit('clear'); }

// Exported implicitly on window for simple usage
window.CS = { socket, joinRoom, sendDraw, sendCursor, sendUndo, sendRedo, sendClear };