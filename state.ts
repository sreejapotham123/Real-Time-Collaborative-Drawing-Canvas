// drawing-state.js — Handles strokes, undo/redo

export class DrawingState {
  constructor() {
    this.strokes = [];
    this.undone = [];
  }

  addStroke(stroke) {
    this.strokes.push(stroke);
    this.undone = []; // clear redo stack
  }

  undo() {
    if (this.strokes.length > 0) {
      const stroke = this.strokes.pop();
      this.undone.push(stroke);
    }
  }

  redo() {
    if (this.undone.length > 0) {
      const stroke = this.undone.pop();
      this.strokes.push(stroke);
    }
  }

  getAll() {
    return this.strokes;
  }
}
