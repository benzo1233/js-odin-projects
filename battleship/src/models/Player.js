import { Gameboard } from "./Gameboard.js";

class Player {
  constructor(name) {
    this.name = name;
    this.board = new Gameboard();
    this.memoization = new Set();
  }

  computerMove() {
    const x = Math.floor(Math.random() * 12 + 1);
    const y = Math.floor(Math.random() * 12 + 1);
    const point = [x, y];
    if (this.memoization.has(point.toString())) {
      return this.computerMove();
    } else {
      this.memoization.add(point.toString());
      console.log(this.memoization.keys());
      return point;
    }
  }
}

export { Player };
