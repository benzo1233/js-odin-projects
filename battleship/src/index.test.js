const { Ship } = require("./classes/Ship.js");
const { Gameboard } = require("./classes/Gameboard.js");
const { Player } = require("./classes/Player.js");

describe("Unit Test for Ship", () => {
  let ship;

  beforeEach(() => {
    ship = new Ship(2);
  });

  test("initialized w/ the correct length", () => {
    expect(ship.length).toBe(2);
  });

  test("intialized with 0 hits", () => {
    expect(ship.numOfHits).toBe(0);
  });

  test("registers hits", () => {
    ship.hit();
    expect(ship.numOfHits).toBe(1);
  });

  test("not sunk after receiving not enough hits", () => {
    ship.hit();
    expect(ship.isSunk()).toBe(false);
  });

  test("sunk after receiving enough hits", () => {
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });
});

describe("Unit Test for Gameboard", () => {
  let newBoard;
  let ship;
  let ship1;

  beforeEach(() => {
    newBoard = new Gameboard();
    ship = new Ship(1);
  });

  test("places a ship at specified coordinates", () => {
    newBoard.placeShip([1, 1], ship);
    expect(newBoard.board.get("1,1")).toBe(ship);
  });

  test("handles repeated ship placement correctly", () => {
    ship1 = new Ship(1);

    newBoard.placeShip([1, 2], ship);
    newBoard.placeShip([1, 2], ship1);

    expect(newBoard.placeShip([1, 2], ship1)).toBe("Cannot Place Ship Here");
  });

  test("registers successful attack", () => {
    newBoard.placeShip([1, 1], ship);
    newBoard.receiveAttack([1, 1]);
    expect(ship.numOfHits).toBe(1);
  });

  test("registers unsuccessful attack", () => {
    newBoard.placeShip([1, 2], ship);
    newBoard.receiveAttack([1, 1]);
    expect(newBoard.board.get("1,1")).toBe("missed");
  });

  test("handles repeated attack correctly", () => {
    ship1 = new Ship(1);

    newBoard.receiveAttack([1, 2]);
    expect(newBoard.receiveAttack([1, 2])).toBe("Already Hit");
  });

  test("update remaining ship count after ship is sunk", () => {
    newBoard.placeShip([1, 2], ship);
    newBoard.placeShip([1, 3], ship);
    newBoard.placeShip([5, 4], ship);

    newBoard.receiveAttack([5, 4]);
    expect(newBoard.numOfShips).toBe(2);
  });
});

describe("Unit Test for Player", () => {
  let player;
  let computer;

  beforeEach(() => {
    player = new Player("Player");
    computer = new Player("Computer");
  });

  test("player is intialized", () => {
    expect(player.name).toBe("Player");
  });

  test("computer is intialized", () => {
    expect(computer.name).toBe("Computer");
  });

  test("player should contain its own gameboard", () => {
    expect(player.board).toBeInstanceOf(Gameboard);
  });

  test("attacks opponents board", () => {
    const ship = new Ship();
    computer.board.placeShip([1, 1], ship);
    computer.board.receiveAttack([1, 1]);
    expect(computer.board.board.get("1,1")).toBe("hit");
  });
});
