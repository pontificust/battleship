import { Ship } from "./Ship.js";

export const SHIPS = [
  { name: "imperial-star-destroyer", length: 5 },
  { name: "victory-class-frigate", length: 4 },
  { name: "tie-defender-squadron", length: 3 },
  { name: "interdictor-cruiser", length: 3 },
  { name: "lambda-class-shuttle", length: 2 },
];

export class Gameboard extends EventTarget {
  constructor() {
    super();
    this.size = 9;
    this.map = new Map();
    this.attacked = { hitCells: new Set(), missedCells: new Set() };
  }

  #randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  #randomCoords(length) {
    const dirs = [
      [0, 1],
      [0, -1],
      [1, 0],
      [-1, 0],
    ];
    let coordToPlace = [
      [this.#randomNumber(0, 9), this.#randomNumber(0, 9)],
      dirs[this.#randomNumber(0, 3)],
    ];
    let numberOfTries = 100;

    while (
      (!this.#canPlaceShip(...coordToPlace, length) ||
        this.#isCrossingShip(...coordToPlace, length)) &&
      numberOfTries > 0
    ) {
      coordToPlace = [
        [this.#randomNumber(0, 9), this.#randomNumber(0, 9)],
        dirs[this.#randomNumber(0, 3)],
      ];
      numberOfTries -= 1;
    }
    return numberOfTries === 0 ? null : coordToPlace;
  }

  #isAdjacentCellOccupied(x, y) {
    const adjacentCoords = [
      JSON.stringify([x, y + 1]),
      JSON.stringify([x, y - 1]),
      JSON.stringify([x + 1, y]),
      JSON.stringify([x - 1, y]),
      JSON.stringify([x + 1, y + 1]),
      JSON.stringify([x - 1, y - 1]),
      JSON.stringify([x + 1, y - 1]),
      JSON.stringify([x - 1, y + 1]),
    ];
    return adjacentCoords.some((coord) => this.map.has(coord));
  }

  #isCrossingShip([x, y], [dx, dy], shipLength) {
    for (let i = 0; i < shipLength; i += 1) {
      if (
        this.map.has(JSON.stringify([x + dx * i, y + dy * i])) ||
        this.#isAdjacentCellOccupied(x + dx * i, y + dy * i)
      )
        return true;
    }
    return false;
  }

  #canPlaceShip([x, y], [dx, dy], shipLength) {
    return (
      x + dx * (shipLength - 1) >= 0 &&
      x + dx * (shipLength - 1) <= this.size &&
      y + dy * (shipLength - 1) >= 0 &&
      y + dy * (shipLength - 1) <= this.size
    );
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

    const [dx, dy] = dir;

    if (!Number.isInteger(dx) || !Number.isInteger(dy))
      throw TypeError("Wrong type! Please correct pair of integers!");

    if (!this.#canPlaceShip(firstPoint, dir, shipLength))
      throw RangeError("The coordinates must be in range between 0 and 9!");

    if (Math.abs(dx) + Math.abs(dy) !== 1)
      throw RangeError(
        "The step of the dir vector must 1 in one of four directions!",
      );

    if (this.#isCrossingShip(firstPoint, dir, shipLength))
      throw Error("The cell has already been visited!");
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

    if (this.map.size === 17) {
      this.dispatchEvent(this.#createEvent("fleetIsReady", {}));
    }
  }

  randomPlaceFleet() {
    for (let i = 0; i <= 4; i += 1) {
      const { name, length } = SHIPS[i];
      let randomCoords = this.#randomCoords(length);
      if (!randomCoords) {
        this.reset();
        this.randomPlaceFleet();
        return;
      }
      const [firstPoint, dir] = randomCoords;
      this.placeShip(length, firstPoint, dir, name);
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

    if (this.isAllSunk()) {
      console.log("sunk");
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
