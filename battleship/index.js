function helper() {
  console.log("works");
}

class Ship {
  constructor(length) {
    this.length = length;
    this.numOfHits = 0;
  }

  hit() {
    this.numOfHits++;
  }

  isSunk() {
    if (this.length === this.numOfHits) {
      return true;
    }
    return false;
  }
}

class Gameboard {
  constructor() {
    this.board = new Map();
    this.numOfShips = 5;
  }

  placeShip(coords, ship) {
    //Check if the coords on board are free
    //if yes, create ship object and mark space as take.
    const strCoords = coords.join(",");

    if (this.board.get(strCoords) === undefined) {
      this.board.set(strCoords, ship);
    }
  }

  receiveAttack(coords) {
    //check if coords are available
    // if yes, find ship associated w/ coord and run hit() on ship
    const strCoords = coords.join(",");

    if (typeof this.board.get(strCoords) === "object") {
      const shipHit = this.board.get(strCoords);
      shipHit.hit();

    //Check if ship is sunk, if so reduce num of ships.
      if (shipHit.isSunk) this.numOfShips--;
    } else {
      //record missed shot
      this.board.set(strCoords, "missed");
    }
  }
}

// export { test }; //ESM, jest requires babel
module.exports = { helper, Ship, Gameboard };
