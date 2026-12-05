import "./assets/css/styles.css";
import { Gameboard, Player, render } from "./modules/modules.js";

document.addEventListener("DOMContentLoaded", () => {
  let player1, player2, board1, board2;

  const lengths = [2, 3, 3, 4, 5];
  board1 = new Gameboard();
  board2 = new Gameboard();
  player1 = new Player("player1", false, board1, board2);
  player2 = new Player("player2", true, board2, board1);

  lengths.forEach((length, idx) => {
    board1.placeShip(length, [idx * 2, 0], [0, 1]);
    board2.placeShip(length, [idx * 2, 0], [0, 1]);
  });

  render([board1, board2]);
});
