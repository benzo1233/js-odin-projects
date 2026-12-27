import { Player } from "./Player.js";
import { Ship } from "./Ship.js";

let player;
let comp;

let ship;
let ship1;

let currPlayer;
let currBoard;

function createGame() {
  player = new Player("Player");
  // TESTING
  ship = new Ship(1);
  player.board.placeShip([3, 3], ship);
  player.board.placeShip([2, 3], ship);
  player.board.placeShip([1, 3], ship);

  comp = new Player("Computer");
  //TESTING
  ship1 = new Ship(2);
  comp.board.placeShip([1, 1], ship1);
  comp.board.placeShip([1, 2], ship1);
  comp.board.placeShip([1, 3], ship1);

  currPlayer = player;
  currBoard = comp;

  // TESTING
  // player.board.receiveAttack([3, 3]);
  // player.board.receiveAttack([4, 4]);
  for (let x = 1; x <= 12; x++) {
    for (let y = 1; y <= 12; y++) {
      player.board.placeShip([x, y], ship1);
    }
  }
}

function switchPlayerBoard() {
  currBoard = currBoard === player ? comp : player;
  currPlayer = currPlayer === player ? comp : player;
}

function getCurrPlayer() {
  return currPlayer;
}

function getCurrBoard() {
  return currBoard;
}

function returnPlayers() {
  return { player, comp };
}

function checkEnd(player) {
  if (player.board.numOfShips === 0) {
    return true;
  }
  return false;
}

export {
  createGame,
  switchPlayerBoard,
  getCurrPlayer,
  getCurrBoard,
  returnPlayers,
  checkEnd,
};
