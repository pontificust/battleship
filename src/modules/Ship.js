export class Ship {
  constructor(length, name) {
    if (!Number.isInteger(length))
      throw new TypeError("Please, input a correct positive digit");

    if (length <= 0 || length > 5)
      throw new RangeError(
        "Please, input a digit which is in the range between 1 and 5, including the edges",
      );

    this.length = length;
    this.name = name;
    this.hits = 0;
  }

  hit() {
    this.hits += this.isSunk() ? 0 : 1;
  }

  isSunk() {
    return this.length === this.hits;
  }
}
