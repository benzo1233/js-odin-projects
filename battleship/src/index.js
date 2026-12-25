// import { createGame } from "./models/Game.js";
import * as Game from "./models/Game.js";
import * as View from "./views/GameView.js";
// import { View } from "./views/GameView.js";
import { initializeEventListeners } from "./controller/GameController.js";

Game.createGame();
initializeEventListeners();
// const boardSelector = document.querySelector(".gameBoard");
// const compSelector = document.querySelector(".computerBoard");

const { player, comp } = Game.returnPlayers();
View.renderBoard(player);
View.renderBoard(comp);
