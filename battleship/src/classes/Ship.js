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

module.exports = { Ship };
