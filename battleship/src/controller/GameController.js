import * as View from "../views/GameView.js";
import * as Game from "../models/Game.js";

export function playGame(player, coords) {
  const selector =
    player.name === "player"
      ? document.querySelector(".gameBoard")
      : document.querySelector(".computerBoard");

  player.board.receiveAttack(coords);
  View.renderBoard(player);

  if (Game.checkEnd(player)) {
    document.querySelector(".playerBoard").classList.add("disabled");
    const msgBoard = document.querySelector(".msgBoard");
    msgBoard.textContent = `${Game.getCurrPlayer().name} won!`;
    return;
  }

  setTimeout(() => {
    Game.switchPlayerBoard();

    // Updates the display for turns
    View.renderMsgBoard(
      Game.getCurrBoard(),
      document.getElementById("msgBoard"),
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
  Game.switchPlayerBoard();

  setTimeout(() => {
    View.renderMsgBoard(
      Game.getCurrBoard(),
      document.getElementById("msgBoard"),
    );
  }, 2000);
}

// ========== EVENT LISTENERS ==========

export function initializeEventListeners() {
  const content = document.getElementById("content");
  View.renderMsgBoard(
    Game.getCurrBoard().name,
    document.getElementById("msgBoard"),
  );

  content.addEventListener("click", (e) => {
    const element = e.target;

    if (element.classList.contains("coord")) {
      const row = Number(e.target.dataset.row);
      const col = Number(e.target.dataset.col);
      const coords = [row, col];
      playGame(Game.getCurrBoard(), coords);
    }
    // if (element.id === "start") {
    //   console.log("start");
    // }
    // if (element.id === "reset") {
    //   console.log("reset");
    // }
  });
}
