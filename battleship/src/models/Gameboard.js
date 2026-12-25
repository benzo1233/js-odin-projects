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
      return true;
    } else {
      return false;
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
      if (shipHit.isSunk) {
        this.numOfShips--;
        return;
      }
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

export { Gameboard };
