const { Gameboard } = require("./Gameboard.js");

class Player {
  constructor(name) {
    this.name = name;
    this.board = new Gameboard();
  }
}

module.exports = { Player };
