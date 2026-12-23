import { View } from "../views/GameView.js";
import { createGame } from "../models/Game.js";

const game = createGame();

export function playGame(player, coords) {
  player.board.receiveAttack(coords);
  View.renderBoard(player, document.getElementById("playerBoard"));

  setTimeout(() => {
    game.switchPlayer();
    View.renderBoard(game.getCurrPlayer(), document.getElementById("playerBoard"));
  }, 2000);
}

// ========== EVENT LISTENERS ==========

export function initializeEventListeners() {
  const content = document.getElementById("content");

  content.addEventListener("click", (e) => {
    const element = e.target;
    if (element.classList.contains("coord")) {
      const row = Number(e.target.dataset.row);
      const col = Number(e.target.dataset.col);
      const coords = [row, col];
      console.log(coords);
      playGame(game.getCurrPlayer(), coords);
    }
    if (element.id === "start") {
      console.log("start");
    }
    if (element.id === "reset") {
      console.log("reset");
    }
  });
}
