import * as Game from "./models/Game.js";
import * as View from "./views/GameView.js";
import { initializeEventListeners } from "./controller/GameController.js";

Game.createGame();
initializeEventListeners();

const { player, comp } = Game.returnPlayers();
View.updateNummOfShips(player);
View.updateNummOfShips(comp);

View.renderBoard(player);
View.renderBoard(comp);
