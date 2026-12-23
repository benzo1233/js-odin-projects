import { Player } from "./Player.js";
import { Ship } from "./Ship.js";

export function createGame() {
  const player = new Player("Player");
  const ship = new Ship(1);
  player.board.placeShip([3, 3], ship);

  const comp = new Player("Computer");
  const ship1 = new Ship(2);
  comp.board.placeShip([1, 1], ship1);
  comp.board.placeShip([1, 2], ship1);

  let currPlayer = player;
  player.board.receiveAttack([3, 3]);
  player.board.receiveAttack([4, 4]);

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

  return { switchPlayer, getCurrPlayer };
}
