function startGame() {
  let gameOver = false;
  let currPlayer = "";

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

const View = (() => {
  function createBoard() {
    for (let i = 0; i < 12; i++) {
      for (let j = 0; j < 12; j++) {
        const btn = document.createElement("button");
        btn.className = "coord";
        btn.dataset.row = i + 1;
        btn.dataset.col = j + 1;
        gameboard.append(btn);
      }
    }
  }
  return { createBoard };
})();

// ========== EVENT LISTENERS ==========
const start = document.getElementById("start");
const gameboard = document.getElementById("gameboard");
const reset = document.getElementById("reset");

View.createBoard();

start.addEventListener(() => {});

module.exports = { View };
