import { beforeEach, describe, expect, test } from "@jest/globals";
import { Gameboard } from "../src/modules/Gameboard.js";

describe("Gameboard", () => {
  let board;

  beforeEach(() => {
    board = new Gameboard();
  });
  describe("placeShip(length)", () => {
    test("adds the input ship to the map", () => {
      const lengths = [2, 3, 3, 4, 5];

      lengths.forEach((length, idx) => {
        board.placeShip(length, [1 + idx, 1], [0, 1]);
      });

      for (let i = 1; i <= 5; i += 1) {
        let x = i;
        const y = 1;
        let j = lengths[i - 1];
        while (j--) {
          expect(board.map.has(JSON.stringify([x, y + j]))).toEqual(true);
          expect(board.map.get(JSON.stringify([x, y + j])).length).toEqual(
            lengths[i - 1],
          );
        }
      }
    });

    test("wrong type of firstPoint and dir leads to TypeError", () => {
      const wrongInputs = [
        [null, null],
        [null, [0, 1]],
        [[1, 1], null],
        [
          [undefined, 1],
          [0, 1],
        ],
        [
          [NaN, Infinity],
          [-Infinity, NaN],
        ],
        [[], []],
        [[1, 1], [1.5, 0.1]],
        [[1,2,3], [2,3,1,4,5,]]
      ];

      wrongInputs.forEach((wrongInput) => {
        expect(() => board.placeShip(5, wrongInput[0], wrongInput[1])).toThrow(
          TypeError,
        );
      });
    });

    test("if firstPoint's coords are out of the board throw a RangeError", () => {
      const wrongInputs = [
        [10, 10],
        [100, 100],
        [0, 0],
        [0, 1],
        [1, 0],
        [-1, 0],
        [-1000, -4432],
      ];

      wrongInputs.forEach((wrongInput) => {
        expect(() => board.placeShip(5, wrongInput, [0, 1])).toThrow(
          RangeError,
        );
      });
    });

    test("if dir leads beyond the borders of the board throw a RangeError", () => {
      const wrongInputs = [
        [-100, -100],
        [100, 100],
        [0, 100000],
        [234444444, 1],
        [15, 1],
        [-10, 20],
        [-1000, -4432],
        [1, 0]
      ];

      wrongInputs.forEach((wrongInput) => {
        expect(() => board.placeShip(5, [8, 2], wrongInput)).toThrow(
          RangeError,
        );
      });
    });
  });
});
