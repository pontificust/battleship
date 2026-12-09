import { createElement, Element } from "./modules.js";
import lambdaImg from "../assets/img/lambda-class-shuttle.svg";
import tieImg from "../assets/img/tie-defender-squadron.svg";
import interdictorImg from "../assets/img/interdictor-cruiser.svg";
import victoryImg from "../assets/img/victory-class-frigate.svg";
import imperialImg from "../assets/img/imperial-star-destroyer.svg";
import hitImg from "../assets/img/hit.svg";
import missImg from "../assets/img/miss.svg";
import muteImg from "../assets/img/mute.svg";
import unmuteImg from "../assets/img/unmute.svg";

const IMAGES = {
  "lambda-class-shuttle": lambdaImg,
  "tie-defender-squadron": tieImg,
  "interdictor-cruiser": interdictorImg,
  "victory-class-frigate": victoryImg,
  "imperial-star-destroyer": imperialImg,
  hit: hitImg,
  miss: missImg,
  mute: muteImg,
  unmute: unmuteImg,
};

const COORDS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];

export class Render {
  renderMute = () => {
    const muteImg = document.querySelector(".footer__icon.sound");
    const audioBtn = document.querySelector("[data-id='audio']");

    if (muteImg.getAttribute("data-id") === "mute") {
      muteImg.src = IMAGES["unmute"];
      muteImg.setAttribute("data-id", "unmute");
      audioBtn.classList.remove("mute");
    } else {
      muteImg.src = IMAGES["mute"];
      muteImg.setAttribute("data-id", "mute");
      audioBtn.classList.add("mute");
    }
  };

  renderWin = (isEnemy) => {
    const turnDesc = document.querySelector(".header__turn-desc");
    const autoBtn = document.querySelector("[data-id='auto']");
    const enemyBoard = document.querySelector(".main__board-cells.enemy");

    turnDesc.textContent = isEnemy ? "you win" : "you lose";
    turnDesc.classList.add(`${isEnemy ? "win" : "lose"}`);
    enemyBoard.classList.add("off");
    autoBtn.classList.add("off");
  };

  renderStart = () => {
    const resetBtn = document.querySelector("[data-id='randomize']");
    const autoBtn = document.querySelector("[data-id='start']");
    const enemyBoard = document.querySelector(".main__board-cells.enemy.off");

    resetBtn.setAttribute("data-id", "reset");
    resetBtn.querySelector("span").textContent = "reset";

    autoBtn.setAttribute("data-id", "auto");
    autoBtn.querySelector("span").textContent = "auto fire";

    enemyBoard.classList.remove("off");
  };

  renderReset() {
    const bars = document.querySelectorAll("meter");
    const scores = document.querySelectorAll(".main__score span");
    const log = document.querySelector(".aside__log-events");
    const resetBtn = document.querySelector("[data-id='reset']");
    const autoBtn = document.querySelector("[data-id='auto']");
    const enemyBoard = document.querySelector(".main__board-cells.enemy");
    const cells = document.querySelectorAll(".main__board-cell");
    const turnDesc = document.querySelector(".header__turn-desc");

    turnDesc.textContent = "your turn";
    turnDesc.classList.remove("win");
    turnDesc.classList.remove("lose");

    resetBtn.setAttribute("data-id", "randomize");
    resetBtn.querySelector("span").textContent = "randomize";

    autoBtn.setAttribute("data-id", "start");
    autoBtn.querySelector("span").textContent = "start";

    enemyBoard.classList.add("off");
    autoBtn.classList.remove("off");
    cells.forEach((cell) => (cell.textContent = ""));

    bars.forEach((bar) => {
      bar.value = bar.max;
      if (bar.closest(".aside__health-ship")) {
        bar.closest(".aside__health-ship").style.filter = "";
        bar.previousElementSibling.querySelector(
          "[data-id='health']",
        ).textContent = "100%";
        return;
      }
      bar.style.filter = "";
      bar.previousElementSibling.textContent = "shield integrity 100%";
    });

    scores.forEach((score) => (score.textContent = "0"));

    log.textContent = "";
  }
  renderCurrentTarget = (isEnemy, attackedShip) => {
    if (!isEnemy) return;

    const targetImg = document.querySelector(".footer__panel-target__img");
    const targetName = document.querySelector(`[data-id="target"]`);

    targetImg.src = IMAGES[attackedShip.name];
    targetName.textContent = attackedShip.name;
  };

  renderShipHealth = (isEnemy, attackedShip) => {
    if (isEnemy) return;

    const shipHealthBar = document.querySelector(
      `[data-id="${attackedShip.name}"]`,
    );
    const shipHealthDesc =
      shipHealthBar.previousElementSibling.querySelector("[data-id='health']");
    const shipHealthContainer = shipHealthBar.closest(".aside__health-ship");

    shipHealthBar.max = attackedShip.length;
    shipHealthBar.value = attackedShip.length - attackedShip.hits;
    const shipHp = Math.floor(
      (+shipHealthBar.value / +shipHealthBar.max) * 100,
    );
    shipHealthDesc.textContent = `${shipHp}%`;
    shipHealthContainer.style.filter = `hue-rotate(${shipHp - 100}deg)`;
  };

  renderFleetHealth = (isEnemy) => {
    if (isEnemy) return;

    const healthBar = document.querySelector(".footer__indicator-bar");
    const healthBarDesc = document.querySelector(
      ".footer__health-indicator-desc",
    );

    healthBar.value = +healthBar.value - 1;
    const fleetHp = Math.floor((+healthBar.value / +healthBar.max) * 100);
    healthBarDesc.textContent = `shield integrity ${fleetHp}%`;
    healthBar.style.filter = `hue-rotate(${fleetHp - 100}deg)`;
  };

  renderTurn = (isEnemy) => {
    const headerTurn = document.querySelector(".header__turn-desc");
    headerTurn.textContent = isEnemy ? "your turn" : "enemy's turn";
  };

  renderScore = (realPlayer, computerPlayer) => {
    const headerScoreContainers =
      document.querySelectorAll(`.main__score span`);
    headerScoreContainers.forEach((headerScoreContainer) => {
      if (headerScoreContainer.classList.contains("enemy")) {
        headerScoreContainer.textContent = computerPlayer.score;
        return;
      }
      headerScoreContainer.textContent = realPlayer.score;
    });
  };

  renderLog = ({ attackPoint }, isEnemy, isHit) => {
    const combatLog = document.querySelector(".aside__log-events");
    const [x, y] = attackPoint;
    const now = new Date();
    const li = createElement(
      new Element(
        "li",
        [
          new Element("img", "", {
            className: "aside__log-event__icon",
            alt: isHit ? "hit" : "miss",
            src: isHit ? IMAGES["hit"] : IMAGES["miss"],
          }),
          new Element("span", now.toLocaleTimeString("en-GB"), {}),
          new Element("span", `${isHit ? "hit" : "miss"} on ${COORDS[x]}-${y}`),
        ],
        { className: "aside__log-event" },
      ),
    );
    li.style.color = !isEnemy ? "red" : "green";
    combatLog.appendChild(li);
  };

  renderAttack = ({ attackPoint }, isEnemy, isHit) => {
    const [x, y] = attackPoint;
    const hitSelector = isEnemy
      ? `.main__board-cell.enemy[x="${x}"][y="${y}"]`
      : `.main__board-cell[x="${x}"][y="${y}"]`;

    const hitCell = document.querySelector(hitSelector);
    const hitImg = createElement(
      new Element("img", null, {
        className: "main__board-cell__img",
        src: isHit ? IMAGES["hit"] : IMAGES["miss"],
      }),
    );
    hitCell.appendChild(hitImg);
  };

  renderBoard = (isEnemy) => {
    const boardClass = isEnemy
      ? ".main__board-cells.enemy"
      : ".main__board-cells";
    const boardCells = document.querySelector(boardClass);
    boardCells.textContent = "";
    for (let i = 0; i <= 9; i += 1) {
      for (let j = 0; j <= 9; j += 1) {
        const li = createElement(
          new Element("li", null, {
            className: `main__board-cell${isEnemy ? " enemy" : ""}`,
            x: j,
            y: i,
          }),
        );
        boardCells.appendChild(li);
      }
    }
  };

  renderShip = ({ shipLength, firstPoint, dir, shipName }, isEnemy) => {
    if (isEnemy) return;
    const boardShips = document.querySelector(".main__board-ships");

    if (boardShips.children.length === 5) {
      boardShips.textContent = "";
    }

    const [dx, dy] = dir;
    const [x, y] = firstPoint;
    const isVertical = Math.abs(dy) > 0;
    const xCoord = dx < 0 ? x + 1 - (shipLength - 1) : x + 1;
    const yCoord = dy < 0 ? y + 1 - (shipLength - 1) : y + 1;
    const style = [
      { name: "x-coord", value: xCoord },
      { name: "y-coord", value: yCoord },
      { name: `${isVertical ? "y" : "x"}-length`, value: shipLength },
    ];
    const li = new Element(
      "li",
      [
        new Element("img", "", {
          className: `main__board-img${isVertical ? " vertical" : ""}`,
          src: IMAGES[shipName],
        }),
      ],
      { className: "main__board-ship", style: style },
    );

    boardShips.appendChild(createElement(li));
  };
}
