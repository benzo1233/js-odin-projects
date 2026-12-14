// import { test } from "./index.js"; //ESM, jest requires babel
const { Ship, Gameboard, helper } = require("./index.js");

describe("Unit Test for Ship", () => {
  let ship;

  beforeEach(() => {
    ship = new Ship(2);
  });

  test("Ship is defined", () => {
    expect(ship).toBeDefined();
  });
  test("Ship length is correct", () => {
    expect(ship.length).toBe(2);
  });
  test("Ship is not sunk", () => {
    ship.hit();
    expect(ship.isSunk()).toBe(false);
  });
  test("Ship is sunk", () => {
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
    ship1 = new Ship(1);
  });

  test("Gameboard is defined", () => {
    expect(Gameboard).toBeDefined();
  });

  test("Gameboard placeShip method places ship at correct coordinates", () => {
    newBoard.placeShip([1, 1], ship);
    expect(newBoard.board.get("1,1")).toBe(ship);
  });

  test("Gameboard receiveAttack Method Increments the hit counter for ship hit at Coordinate", () => {
    newBoard.placeShip([1, 1], ship);
    newBoard.receiveAttack([1, 1]);
    expect(newBoard.board.get("1,1").numOfHits).toBe(1);
  });

  test("Gameboard receiveAttack Method marks missed shots at Coordinate", () => {
    newBoard.placeShip([1, 2], ship);
    newBoard.receiveAttack([1, 1]);
    expect(newBoard.board.get("1,1")).toBe("missed");
  });

  test("Gameboard can track num of ships (w/ 5 ships and 1 sunken)", () => {
    newBoard.placeShip([1, 2], ship);
    newBoard.placeShip([5, 4], ship1);

    newBoard.receiveAttack([5, 4]);
    expect(newBoard.numOfShips).toBe(4);
  });
});
