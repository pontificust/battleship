import "./assets/css/styles.css";
import { EventHandler, Gameboard, Player, Render } from "./modules/modules.js";

document.addEventListener("DOMContentLoaded", () => {
  const render = new Render();
  const eventHandler = new EventHandler(render);
  let computerPlayer, realPlayer, computerPlayerBoard, realPlayerBoard;

  const ships = [
    { name: "lambda-class-shuttle", length: 2 },
    { name: "tie-defender-squadron", length: 3 },
    { name: "interdictor-cruiser", length: 3 },
    { name: "victory-class-frigate", length: 4 },
    { name: "imperial-star-destroyer", length: 5 },
  ];

  computerPlayerBoard = new Gameboard();
  realPlayerBoard = new Gameboard();
  computerPlayer = new Player(
    "computerPlayer",
    false,
    computerPlayerBoard,
    realPlayerBoard,
  );
  realPlayer = new Player(
    "realPlayer",
    true,
    realPlayerBoard,
    computerPlayerBoard,
  );
  const boards = [computerPlayerBoard, realPlayerBoard];

  boards.forEach((board) => {
    board.addEventListener("placeShip", (e) => {
      eventHandler.renderShip(e);
    });

    board.addEventListener("fleetIsReady", () => {
      let isEnemy = false;
      if (realPlayer.enemyBoard === board) isEnemy = true;
      eventHandler.renderBoard(isEnemy);
    });

    board.addEventListener("hit", (e) => {
      let isEnemy = false;
      if (realPlayer.enemyBoard === board) isEnemy = true;
      eventHandler.renderAttack(e, isEnemy, true);
    });

    board.addEventListener("miss", (e) => {
      let isEnemy = false;
      if (realPlayer.enemyBoard === board) isEnemy = true;
      eventHandler.renderAttack(e, isEnemy, false);
    });

    // board.addEventListener("sunk", (e) => {
    //   eventHandler.endGame(e);
    // });
  });

  ships.forEach(({ name, length }, idx) => {
    computerPlayerBoard.placeShip(length, [idx * 2, 0], [0, 1], name);
    realPlayerBoard.placeShip(length, [idx * 2, 0], [0, 1], name);
  });

  realPlayerBoard.receiveAttack([0, 0]);
  realPlayerBoard.receiveAttack([9, 9]);

  document.addEventListener("click", (e) => {
    if(e.target.classList.contains("main__board-cell")) {
      eventHandler.click.attack(e, realPlayer, false);
      return;
    }
    
    if(e.target.closest("button").getAttribute("data-id") === "auto") {
      eventHandler.click.attack(e, realPlayer, true);
    }
  });
});
