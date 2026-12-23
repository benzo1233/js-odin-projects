// ========== VIEW ==========

export const View = (() => {
  function renderBoard(player, container) {
    const board = player.board.board;
    const gameboard = document.createElement("div");
    gameboard.classList = "gameBoard";

    for (let i = 0; i < 12; i++) {
      for (let j = 0; j < 12; j++) {
        const btn = document.createElement("button");
        btn.className = "coord";
        btn.dataset.row = i + 1;
        btn.dataset.col = j + 1;
        gameboard.appendChild(btn);
      }
    }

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
  return { renderBoard };
})();
