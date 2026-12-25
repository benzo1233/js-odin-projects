// ========== VIEW ==========

function renderBoard(player) {
  const container =
    player.name === "Player"
      ? document.querySelector(".gameBoard")
      : document.querySelector(".computerBoard");

  const board = player.board.board;
  const gameboard = document.createElement("div");
  gameboard.classList = "gameBoard";

  // Create Board
  for (let i = 0; i < 12; i++) {
    for (let j = 0; j < 12; j++) {
      const btn = document.createElement("button");
      btn.className = "coord";
      btn.dataset.row = i + 1;
      btn.dataset.col = j + 1;
      gameboard.appendChild(btn);
    }
  }

  // Update Board w/ Attack Indicators
  for (const [key, value] of board) {
    const [x, y] = key.split(",");
    console.log(key);
    const btn = gameboard.querySelector(
      `.coord[data-row="${x}"][data-col="${y}"]`,
    );
    if (value === "hit") {
      btn.classList.add("hit");
    } else if (value === "missed") {
      btn.classList.add("missed");
    }
  }

  container.replaceChildren(gameboard);
}

function renderMsgBoard(turn, container) {
  let inverseTurn = turn === "Player" ? "Computer" : "Player";
  turn = String(turn);

  const currBoard = document.createElement("p");
  const currPlayer = document.createElement("p");

  currBoard.textContent = `${turn} Board`;
  currPlayer.textContent = `${inverseTurn} Turn`;

  container.replaceChildren(currBoard, currPlayer);
}

export { renderBoard, renderMsgBoard };
