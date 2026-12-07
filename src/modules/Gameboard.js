import { Ship } from "./Ship.js";

export class Gameboard extends EventTarget {
  constructor() {
    super();
    this.size = 9;
    this.map = new Map();
    this.attacked = { hitCells: new Set(), missedCells: new Set() };
  }

  #createEvent(name, details) {
    return new CustomEvent(name, {
      detail: details,
    });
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

  placeShip(shipLength, firstPoint, dir, shipName) {
    const ship = new Ship(shipLength, shipName);
    this.#checkInput(shipLength, firstPoint, dir);

    const [x, y] = firstPoint;
    const [dx, dy] = dir;

    for (let i = 0; i < shipLength; i += 1) {
      const currentPointSerialized = JSON.stringify([x + dx * i, y + dy * i]);

      this.map.set(currentPointSerialized, ship);
    }

    this.dispatchEvent(
      this.#createEvent("placeShip", { shipLength, firstPoint, dir, shipName }),
    );

    if(this.map.size === 17) {
      this.dispatchEvent(
      this.#createEvent("fleetIsReady", { }),
    );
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
      return "miss";

    if (!this.map.has(attackPointSerialized)) {
      this.dispatchEvent(this.#createEvent("miss", { attackPoint }));
      missedCells.add(attackPointSerialized);
      return "miss";
    }

    const attackedShip = this.map.get(attackPointSerialized);
    attackedShip.hit();

    this.dispatchEvent(this.#createEvent("hit", { attackPoint, attackedShip }));
    hitCells.add(attackPointSerialized);

    if (attackedShip.isSunk()) {
      this.dispatchEvent(this.#createEvent("sunk"));
    }

    this.map.delete(attackPointSerialized);

    if(this.map.size === 0) {
      this.dispatchEvent(this.#createEvent("allSunk"));
    }

    return "hit";
  }

  isAllSunk() {
    return this.map.size === 0 && this.attacked.hitCells.size !== 0;
  }

  reset() {
    this.map = new Map();
    this.attacked.hitCells = new Set();
    this.attacked.missedCells = new Set();
  }
}
