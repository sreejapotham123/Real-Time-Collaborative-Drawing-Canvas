// canvas.js — drawing logic, undo/redo client-side, and replay
(function(){
  const canvas = document.getElementById('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: false });

  // DOM controls
  const colorEl = document.getElementById('color');
  const sizeEl = document.getElementById('size');
  const toolEl = document.getElementById('tool');
  const undoBtn = document.getElementById('undo');
  const redoBtn = document.getElementById('redo');
  const clearBtn = document.getElementById('clear');

  let w = 0, h = 0;
  function resize(){
    // preserve image by saving actions and redrawing on resize
    w = canvas.clientWidth; h = canvas.clientHeight;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawAll();
  }
  window.addEventListener('resize', resize);

  // local action stacks are mirrors of server state
  let actions = []; // array of stroke objects
  let undone = [];

  // in-progress stroke
  let drawing = false;
  let currentStroke = null;
  let userId = null; // assigned by server

  // cursors of other users
  const cursors = new Map(); // userId -> {x,y,color}

  // smooth drawing using requestAnimationFrame
  let pendingDraw = false;

  function init(initData){
    userId = initData.userId;
    actions = initData.actions || [];
    undone = [];
    updateUsersList(initData.users || []);
    redrawAll();
    document.getElementById('status').textContent = 'Connected';
  }

  function redrawAll()