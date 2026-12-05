import "./assets/css/styles.css";
import { EventHandler, Gameboard, Player, Render } from "./modules/modules.js";

document.addEventListener("DOMContentLoaded", () => {
  const render = new Render();
  const eventHandler = new EventHandler(render);
  let computerPlayer, realPlayer, computerPlayerBoard, realPlayerBoard;

  const ships = [
  {name: "lambda-class-shuttle", length: 2},
  {name: "tie-defender-squadron", length: 3},
  {name: "interdictor-cruiser", length: 3},
  {name: "victory-class-frigate", length: 4},
  {name: "imperial-star-destroyer", length: 5},
];
  computerPlayerBoard = new Gameboard();
  realPlayerBoard = new Gameboard();
  computerPlayer = new Player("computerPlayer", false, computerPlayerBoard, realPlayerBoard);
  realPlayer = new Player("realPlayer", true, realPlayerBoard, computerPlayerBoard);
  realPlayerBoard.addEventListener("placeShip", (e) => {
    console.log('adsfa')
    eventHandler.placeShip(e)
  });

  ships.forEach(({name, length}, idx) => {
    computerPlayerBoard.placeShip(length, [idx * 2, 0], [0, 1], name);
    realPlayerBoard.placeShip(length, [idx * 2, 0], [0, 1], name);
  });

  // document.addEventListener("hit", (e) => render(e));
  // document.addEventListener("miss", (e) => render(e));
  // document.addEventListener("sunk", (e) => render(e));
});
