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

// ===============
class Gameboard {
  constructor() {
    this.board = new Map();
    this.numOfShips = 0;
  }

  placeShip(coords, ship) {
    //Check if the coords on board are free
    //if yes, create ship object and mark space as take.
    const strCoords = coords.join(",");

    if (this.board.get(strCoords) === undefined) {
      this.board.set(strCoords, ship);
      this.numOfShips++;
    } else {
      return "Cannot Place Ship Here";
    }
  }

  receiveAttack(coords) {
    //check if coords are available
    // if yes, find ship associated w/ coord and run hit() on ship
    const strCoords = coords.join(",");

    if (typeof this.board.get(strCoords) === "object") {
      const shipHit = this.board.get(strCoords);
      shipHit.hit();
      this.board.set(strCoords, "hit");

      //Check if ship is sunk, if so reduce num of ships.
      if (shipHit.isSunk) this.numOfShips--;
      return;
    } else if (
      this.board.get(strCoords) === "hit" ||
      this.board.get(strCoords) === "missed"
    ) {
      return "Already Hit";
    } else {
      //record missed shot
      this.board.set(strCoords, "missed");
      return "Missed";
    }
  }
}

// ===============
class Player {
  constructor(name) {
    this.name = name;
    this.board = new Gameboard();
  }
}

// export { Ship, Gameboard, Player }; //ESM, jest requires babel
module.exports = { Ship, Gameboard, Player };

// if (typeof module !== "undefined" && module.exports) {
//   module.exports = { Ship, Gameboard, Player };
// }