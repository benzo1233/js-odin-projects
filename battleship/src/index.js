// import { createGame } from "./models/Game.js";
import * as Game from "./models/Game.js";
import * as View from "./views/GameView.js"
// import { View } from "./views/GameView.js";
import { initializeEventListeners } from "./controller/GameController.js";

Game.createGame();
initializeEventListeners();
const boardSelector= document.querySelector(".gameBoard")
View.renderBoard(Game.getCurrPlayer(), boardSelector);
