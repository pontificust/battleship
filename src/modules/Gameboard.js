import { Ship } from "./Ship.js";

export class Gameboard {
  constructor() {
    this.size = 9;
    this.map = new Map();
    this.attacked = { hitCells: new Set(), missedCells: new Set() };
  }

  #checkCoords(coords) {
    if (!Array.isArray(coords) || coords.length !== 2)
      throw TypeError("Wrong type! Please correct pair of integers!");

    const [x, y] = coords;

    if (!Number.isInteger(x) || !Number.isInteger(y))
      throw TypeError("Wrong type! Please correct pair of integers!");

    if (x < 0 || y < 0 || x > this.size || y > this.size)
      throw RangeError("The coordinates must be in range between 0 and 9!");
  }

  #checkInput(shipLength, firstPoint, dir) {
    this.#checkCoords(firstPoint);
    if (!Array.isArray(dir) || dir.length !== 2)
      throw TypeError("Wrong type! Please correct pair of integers!");

    const [x, y] = firstPoint;
    const [dx, dy] = dir;

    if (!Number.isInteger(dx) || !Number.isInteger(dy))
      throw TypeError("Wrong type! Please correct pair of integers!");

    if (
      x + dx * (shipLength - 1) < 0 ||
      x + dx * (shipLength - 1) > this.size ||
      y + dy * (shipLength - 1) < 0 ||
      y + dy * (shipLength - 1) > this.size
    )
      throw RangeError("The coordinates must be in range between 0 and 9!");

    if (Math.abs(dx) + Math.abs(dy) !== 1)
      throw RangeError(
        "The step of the dir vector must 1 in one of four directions!",
      );

    for (let i = 0; i < shipLength; i += 1) {
      if (this.map.has(JSON.stringify([x + dx * i, y + dy * i])))
        throw Error("The cell has already been visited!");
    }
  }

  placeShip(shipLength, firstPoint, dir) {
    const ship = new Ship(shipLength);
    this.#checkInput(shipLength, firstPoint, dir);

    const [x, y] = firstPoint;
    const [dx, dy] = dir;

    for (let i = 0; i < shipLength; i += 1) {
      const currentPointSerialized = JSON.stringify([x + dx * i, y + dy * i]);

      this.map.set(currentPointSerialized, ship);
    }
  }

  receiveAttack(attackPoint) {
    this.#checkCoords(attackPoint);
    const attackPointSerialized = JSON.stringify(attackPoint);
    const { hitCells, missedCells } = this.attacked;

    if (
      hitCells.has(attackPointSerialized) ||
      missedCells.has(attackPointSerialized)
    )
      return;

    if (!this.map.has(attackPointSerialized)) {
      missedCells.add(attackPointSerialized);
      return;
    }

    hitCells.add(attackPointSerialized);
    this.map.get(attackPointSerialized).hit();
    this.map.delete(attackPointSerialized);
  }

  isAllSunk() {
    return (
      this.map.size === 0 &&
      (this.attacked.hitCells.size !== 0 ||
        this.attacked.missedCells.size !== 0)
    );
  }
}
