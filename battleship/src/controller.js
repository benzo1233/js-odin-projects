import { Player } from "./classes/Player.js";
import { Ship } from "./classes/Ship.js";

export function startGame() {
  let gameOver = false;
  let currPlayer = "";
  console.log("Beginning")

  const player = new Player("Player");
  const ship = new Ship(1);
  player.board.placeShip([3, 3], ship);

  const ship1 = new Ship(2);
  const comp = new Player("Computer");
  comp.board.placeShip([1, 1], ship1);
  comp.board.placeShip([1, 2], ship1);

  while (!gameOver) {}
}

// ========== VIEW ==========

export const View = (() => {
  function createBoard(player) {
    const board = player.board;
    const gameboard = document.getElementById("gameBoard");

    console.log(board.keys());
    console.log(board.values());

    for (let i = 0; i < 12; i++) {
      for (let j = 0; j < 12; j++) {
        const btn = document.createElement("button");
        btn.className = "coord";
        btn.dataset.row = i + 1;
        btn.dataset.col = j + 1;
        gameboard.appendChild(btn);
      }
    }
  }
  return { createBoard };
})();

// ========== EVENT LISTENERS ==========
const start = document.getElementById("start");
const gameboard = document.getElementById("gameBoard");
const content = document.getElementById("content");
const reset = document.getElementById("reset");

// Make event listener for entire html,
//make three sections for e.target
//one for hitting start, one for clicking cell, one for reset
export function initializeEventListeners() {
  const content = document.getElementById("content");

  content.addEventListener("click", (e) => {
    const element = e.target;
    if (element.classList.contains("coord")) {
      const row = Number(e.target.dataset.row);
      const col = Number(e.target.dataset.col);
      const point = [row, col];
      console.log(point);
    }
    if (element.id === "start") {
      console.log("start");
    }
    if (element.id === "reset") {
      console.log("reset");
    }
  });
}
