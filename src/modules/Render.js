import { createElement, Element } from "./modules.js";
import lambdaImg from "../assets/img/lambda-class-shuttle.svg";
import tieImg from "../assets/img/tie-defender-squadron.svg";
import interdictorImg from "../assets/img/interdictor-cruiser.svg";
import victoryImg from "../assets/img/victory-class-frigate.svg";
import imperialImg from "../assets/img/imperial-star-destroyer.svg";


  const SHIP_IMAGES = {
  "lambda-class-shuttle": lambdaImg,
  "tie-defender-squadron": tieImg,
  "interdictor-cruiser": interdictorImg,
  "victory-class-frigate": victoryImg,
  "imperial-star-destroyer": imperialImg,
};

export class Render {
  renderShip = ({ shipLength, firstPoint, dir, shipName }) => {
    const boardShips = document.querySelector(".main__board-ships");
    const [, dy] = dir;
    const [x, y] = firstPoint;
    const isVertical = Math.abs(dy) > 0;
    const style = [
      { name: "x-coord", value: x + 1 },
      { name: "y-coord", value: y + 1 },
      { name: `${isVertical ? "y" : "x"}-length`, value: shipLength },
    ];
    const li = new Element(
      "li",
      [new Element("img", "", {
        className: `main__board-img${isVertical ? " vertical" : ""}`,
        src: SHIP_IMAGES[shipName]
      })],
      { className: "main__board-ship", style: style },
    );

    boardShips.appendChild(createElement(li));
  };
}
