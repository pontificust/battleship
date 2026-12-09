import "./assets/css/styles.css";
import {
  GameController,
  Gameboard,
  Player,
  Render,
} from "./modules/modules.js";


document.addEventListener("DOMContentLoaded", () => {
  const gameController = new GameController(Render, Player, Gameboard);



  document.addEventListener("click", (e) => {
    const element = e.target;
    if (
      !(
        element.classList.contains("main__board-cell") ||
        element.closest("button")
      )
    )
      return;

    if (element.classList.contains("main__board-cell")) {
      gameController.click.attack(e, false);
      return;
    }

    if (element.closest("button").getAttribute("data-id") === "auto") {
      gameController.click.attack(e, true);
      return;
    }

    if (element.closest("button").getAttribute("data-id") === "randomize") {
      gameController.click.randomize();
      return;
    }

    if (element.closest("button").getAttribute("data-id") === "start") {
      gameController.click.start();
      console.log(gameController)
      return;
    }

    if (element.closest("button").getAttribute("data-id") === "reset") {
      gameController.click.reset();
      return;
    }

    if (element.closest("button").getAttribute("data-id") === "audio") {
      gameController.click.switchAudio();
    }
  });
});
