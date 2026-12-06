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
    if (
      !(e.target.classList.contains("main__board-cell") ||
      e.target.closest("button"))
    )
      return;
    if (e.target.classList.contains("main__board-cell")) {
      gameController.click.attack(e, false);
      return;
    }

    if (e.target.closest("button").getAttribute("data-id") === "auto") {
      gameController.click.attack(e, true);
    }
  });
});
