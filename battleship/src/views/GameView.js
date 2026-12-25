// ========== VIEW ==========

function renderBoard(player) {
  // Chooses appropriate board to render/updats
  const container =
    player.name === "Player"
      ? document.querySelector(".playerBoard")
      : document.querySelector(".computerBoard");

  const board = player.board.board;
  const gameboard = document.createElement("div");
  gameboard.classList.add("board");

  // Create Board
  for (let i = 0; i < 13; i++) {
    for (let j = 0; j < 13; j++) {
      const btn = document.createElement("button");
      btn.className = "coord";
      btn.dataset.row = i;
      btn.dataset.col = j;
      gameboard.appendChild(btn);
    }
  }

  // Create Atlas Grid
  const atlasX = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
  const atlasY = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  for (let j = 1; j < 13; j++) {
    const btn = gameboard.querySelector(
      `.coord[data-row="0"][data-col="${j}"]`,
    );
    btn.textContent = atlasX.shift();
    btn.classList.remove("coord");
  }

  for (let i = 1; i < 13; i++) {
    const btn = gameboard.querySelector(
      `.coord[data-row="${i}"][data-col="0"]`,
    );
    btn.textContent = atlasY.shift();
    btn.classList.remove("coord");
  }

  // Update Board w/ Attack Indicators
  for (const [key, value] of board) {
    const [x, y] = key.split(",");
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
  turn = turn.name;
  let inverseTurn = turn === "Player" ? "Computer" : "Player";
  turn = String(turn);

  const currPlayer = document.createElement("p");
  currPlayer.classList.add("msgBoard");

  currPlayer.textContent = `${inverseTurn} Turn`;

  container.replaceChildren(currPlayer);
}

function updateNummOfShips(player) {
  if (player.name === "Player") {
    const pd = document.querySelector("#playerDetails");
    const p = document.createElement("p");
    p.textContent = `Number of ships remaining: ${player.board.numOfShips}`;
    pd.replaceChildren(p);
  } else {
    const cd = document.querySelector("#computerDetails");
    const p = document.createElement("p");
    p.textContent = `Number of ships remaining: ${player.board.numOfShips}`;
    cd.replaceChildren(p);
  }
}

export { renderBoard, renderMsgBoard, updateNummOfShips };
