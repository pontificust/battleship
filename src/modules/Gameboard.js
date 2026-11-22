import { Ship } from "./Ship.js";

export class Gameboard {
  constructor() {
    this.size = 9;
    this.map = new Map();
    this.visited = new Set();
  }

  #checkInputCoords(shipLength, coords, dir) {
    if (
      !Array.isArray(coords) ||
      !Array.isArray(dir) ||
      coords.length !== 2 ||
      dir.length !== 2
    )
      throw TypeError();

    coords.forEach((coord, idx) => {
      if (!Number.isInteger(coord) || !Number.isInteger(dir[idx]))
        throw TypeError();

      if (
        coord <= 0 ||
        coord > this.size ||
        coord + dir[idx] * (shipLength - 1) <= 0 ||
        coord + dir[idx] * (shipLength - 1) > this.size
      )
        throw RangeError();
    });
  }

  placeShip(shipLength, firstPoint, dir) {
    this.#checkInputCoords(shipLength, firstPoint, dir);

    const [dx, dy] = dir;
    const ship = new Ship(shipLength);

    let [x, y] = firstPoint;
    let currentPoint = firstPoint;

    while (shipLength--) {
      this.map.set(JSON.stringify(currentPoint), ship);
      currentPoint = [x + dx * shipLength, y + dy * shipLength];
    }
  }
}
