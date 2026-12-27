import * as View from "../views/GameView.js";
import * as Game from "../models/Game.js";

export function playGame(player, coords) {
  document.querySelector(".computerBoard").classList.add("disabled");
  player.board.receiveAttack(coords);
  View.renderBoard(player);
  View.updateNumOfShips(player);

  if (Game.checkEnd(player)) {
    // document.querySelector(".playerBoard").classList.add("disabled");
    View.renderText(
      Game.getCurrPlayer(),
      document.getElementById("msgBoard"),
      "Wins!",
    );

    return;
  }

  setTimeout(() => {
    Game.switchPlayerBoard();

    // Updates the display for turns
    View.renderText(
      Game.getCurrPlayer(),
      document.getElementById("msgBoard"),
      "turn",
    );

    // Computer turn
    setTimeout(() => {
      computerPlayGame();
    }, 1000);
  }, 2000);
}

// ====== Helper for Computer Move =====

function computerPlayGame() {
  const comp = Game.getCurrBoard();
  const compMove = comp.computerMove();
  comp.board.receiveAttack(compMove);

  View.renderBoard(comp, document.querySelector(".playerBoard"));
  View.updateNumOfShips(comp);
  Game.switchPlayerBoard();

  setTimeout(() => {
    View.renderText(
      Game.getCurrPlayer(),
      document.getElementById("msgBoard"),
      "turn",
    );
    document.querySelector(".computerBoard").classList.remove("disabled");
  }, 2000);
}

// ========== EVENT LISTENERS ==========

export function initializeEventListeners() {
  const content = document.getElementById("content");
  View.renderText(
    Game.getCurrPlayer(),
    document.getElementById("msgBoard"),
    "turn",
  );

  content.addEventListener("click", (e) => {
    const element = e.target;

    if (element.classList.contains("coord")) {
      const row = Number(e.target.dataset.row);
      const col = Number(e.target.dataset.col);
      const coords = [row, col];
      playGame(Game.getCurrBoard(), coords);
    }

    if (element.id === "start") {
      const div = document.querySelector(".hidden");
      div.classList.remove("hidden");
    }
  });
}
