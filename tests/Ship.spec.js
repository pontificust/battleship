import { describe, expect, test } from "@jest/globals";
import { Ship } from "../src/modules/Ship.js";

describe("Ship", () => {
  test("creation of a new ship", () => {
    for (let i = 1; i <= 5; i += 1) {
      const ship = new Ship(i);
      expect(ship.length).toEqual(i);
      expect(ship.hits).toEqual(0);
      expect(ship.isSunk()).toEqual(false);
    }
  });

  test("throws the TypeError if the input has a wrong type", () => {
    const inputs = [
      NaN,
      Infinity,
      "1",
      "2",
      "3",
      "4",
      "5",
      null,
      undefined,
      [1],
    ];

    inputs.forEach((input) =>
      expect(() => new Ship(input)).toThrow(
        "Please, input a correct positive digit",
      ),
    );
  });

  test("throws the RangeError if the input <= 0 or > 5", () => {
    const inputs = [-3, -2, -1, 0, 6, 7, 1000];

    inputs.forEach((input) =>
      expect(() => new Ship(input)).toThrow(
        "Please, input a digit which is in the range between 1 and 5, including the edges",
      ),
    );
  });

  describe("hit()", () => {
    test("adds a hit", () => {
      const ship = new Ship(5);
      ship.hit();
      expect(ship.hits).toEqual(1);
    });

    test("if number of hits equals the length of a ship, doesn't add a hit", () => {
      for (let i = 1; i <= 5; i += 1) {
        const ship = new Ship(i);
        let j = i;
        while (j--) {
          ship.hit();
        }
        ship.hit();
        expect(ship.hits).toEqual(ship.length);
      }
    });
  });

  describe("isSunk()", () => {
    test("returns false if the ship doesn't have a hit", () => {
      const ship = new Ship(5);
      expect(ship.isSunk()).toEqual(false);
    });

    test("returns false if the number of hits is less than a ship's length", () => {
      const ship = new Ship(5);
      ship.hit();
      expect(ship.isSunk()).toEqual(false);
    });

    test("returns true if the number of hits equals a ship's length", () => {
      const ship = new Ship(5);
      let i = 5;
      while(i--) {
        ship.hit();
      }
      expect(ship.isSunk()).toEqual(true);
    });
  });
});
