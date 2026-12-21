import { initializeEventListeners, startGame, View } from "./controller.js";

initializeEventListeners();
const player = startGame();
View.createBoard(player);