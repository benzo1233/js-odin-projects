import { createGame } from "./models/Game.js";
import { View } from "./views/GameView.js";
import { initializeEventListeners } from "./controller/GameController.js";

initializeEventListeners();
const game = createGame();
const boardSelector= document.querySelector(".gameBoard")
View.renderBoard(game.getCurrPlayer(), boardSelector);
