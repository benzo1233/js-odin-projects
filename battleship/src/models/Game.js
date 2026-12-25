import { Player } from "./Player.js";
import { Ship } from "./Ship.js";

let currPlayer;
let player;
let comp;
let ship;
let ship1;

function createGame() {
  player = new Player("Player");
  ship = new Ship(1);
  player.board.placeShip([3, 3], ship);

  comp = new Player("Computer");
  ship1 = new Ship(2);
  comp.board.placeShip([1, 1], ship1);
  comp.board.placeShip([1, 2], ship1);

  // Sets first turn to player by rendering computers board to receiveattack
  currPlayer = comp;

  // TESTING
  player.board.receiveAttack([3, 3]);
  player.board.receiveAttack([4, 4]);
  comp.board.receiveAttack([1, 1]);
}

function switchPlayer() {
  if (currPlayer === player) {
    currPlayer = comp;
  } else {
    currPlayer = player;
  }
}

function getCurrPlayer() {
  return currPlayer;
}

function returnPlayers() {
  return { player, comp };
}

function checkEnd(player) {
  if (player.board.numOfShips === 0 ) {
    return true;
  }
  return false;
}

export { createGame, switchPlayer, getCurrPlayer, returnPlayers, checkEnd};
