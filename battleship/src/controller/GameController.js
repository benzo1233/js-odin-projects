import * as View from "../views/GameView.js";
import * as Game from "../models/Game.js";

export function playGame(player, coords) {
  // Registers Attack and renders board to reflect attack.
  player.board.receiveAttack(coords);
  View.renderBoard(player, document.querySelector(".gameBoard"));

  setTimeout(() => {
    // Switch and render other player's board
    Game.switchPlayer();

    View.renderMsgBoard(
      Game.getCurrPlayer().name,
      document.getElementById("msgBoard"),
    );

    View.renderBoard(
      Game.getCurrPlayer(),
      document.querySelector(".gameBoard"),
    );

    // Computer turn
    setTimeout(() => {
      computerPlayGame();
    }, 1000);
  }, 2000);
}

// ====== Helper for Computer Move =====

function computerPlayGame() {
  const comp = Game.getCurrPlayer();
  const compMove = comp.computerMove();
  comp.board.receiveAttack(compMove);

  View.renderBoard(comp, document.querySelector(".gameBoard"));
  Game.switchPlayer();

  setTimeout(() => {
    View.renderMsgBoard(
      Game.getCurrPlayer().name,
      document.getElementById("msgBoard"),
    );

    View.renderBoard(
      Game.getCurrPlayer(),
      document.querySelector(".gameBoard"),
    );
  }, 2000);
}

// ========== EVENT LISTENERS ==========

export function initializeEventListeners() {
  const content = document.getElementById("content");
  View.renderMsgBoard(
    Game.getCurrPlayer().name,
    document.getElementById("msgBoard"),
  );

  content.addEventListener("click", (e) => {
    const element = e.target;

    if (element.classList.contains("coord")) {
      const row = Number(e.target.dataset.row);
      const col = Number(e.target.dataset.col);
      const coords = [row, col];
      console.log(coords);
      playGame(Game.getCurrPlayer(), coords);
    }
    if (element.id === "start") {
      console.log("start");
    }
    if (element.id === "reset") {
      console.log("reset");
    }
  });
}
