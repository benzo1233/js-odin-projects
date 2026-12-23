import { createGame } from "./models/Game.js";
import { View } from "./views/GameView.js";
import { initializeEventListeners } from "./controller/GameController.js";

initializeEventListeners();
const { getCurrPlayer } = createGame();
View.renderBoard(getCurrPlayer(), document.getElementById("playerBoard"));
