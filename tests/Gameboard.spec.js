import { beforeEach, describe, expect, test, jest } from "@jest/globals";
import { Gameboard } from "../src/modules/Gameboard.js";

describe("Gameboard", () => {
  let board;

  beforeEach(() => {
    board = new Gameboard();
  });

  describe("isAllSunk()", () => {
    test("if the board has not been populated yet returns false", () => {
      expect(board.isAllSunk()).toEqual(false);
    });

    test("returns true if the board is empty but hitCells is not empty", () => {
      board.placeShip(3, [0, 0], [0, 1]);
      const coordsToAttack = [
        [0, 0],
        [0, 1],
        [0, 2],
      ];
      coordsToAttack.forEach((coord) => board.receiveAttack(coord));
      expect(board.isAllSunk()).toEqual(true);
    });

    test("returns false if the board is not as well as hitCells is not empty", () => {
      board.placeShip(3, [0, 0], [0, 1]);
      board.receiveAttack([0, 1]);
      expect(board.isAllSunk()).toEqual(false);
    });
  });

  describe("receiveAttack(attackPoint)", () => {
    beforeEach(() => {
      const lengths = [2, 3, 3, 4, 5];

      lengths.forEach((length, idx) => {
        board.placeShip(length, [0 + idx, 0], [0, 1]);
      });
    });

    test("fires a 'miss' event with coordinates when an attack misses", () => {
      const missSpy = jest.fn();

      board.addEventListener("miss", missSpy);

      board.receiveAttack([6, 6]);

      expect(missSpy).toHaveBeenCalledTimes(1);

      expect(
        JSON.stringify(missSpy.mock.calls[0][0].detail.attackPoint),
      ).toEqual("[6,6]");
    });

    test("fires a 'hit' event with coordinates when an attack misses", () => {
      const hitSpy = jest.fn();

      board.addEventListener("hit", hitSpy);

      board.receiveAttack([3, 1]);

      expect(hitSpy).toHaveBeenCalledTimes(1);

      expect(
        JSON.stringify(hitSpy.mock.calls[0][0].detail.attackPoint),
      ).toEqual("[3,1]");
    });

        test("if hit leads to ship's sunk, board produces a sunk event", () => {
      const shipCoords = [
        [0, 0],
        [0, 1],
        [0, 2],
      ];
      const sunkSpy = jest.fn();

      board.addEventListener('sunk', sunkSpy);
      shipCoords.forEach(coord => board.receiveAttack(coord));
      expect(sunkSpy).toHaveBeenCalledTimes(1);
    });

    test("wrong type of attackPoint leads to TypeError", () => {
      const wrongInputs = [
        [null, null],
        [null, undefined],
        [NaN, null],
        [[undefined, 1]],
        [[NaN, Infinity]],
        [[], []],
        [
          [1, 1],
          [1.5, 0.1],
        ],
        [
          [1, 2, 3],
          [2, 3, 1, 4, 5],
        ],
      ];

      wrongInputs.forEach((wrongInput) => {
        expect(() => board.receiveAttack(wrongInput)).toThrow(
          TypeError("Wrong type! Please correct pair of integers!"),
        );
      });
    });

    test("if attackPoint's coords are out of the board throw a RangeError", () => {
      const wrongInputs = [
        [10, 10],
        [100, 100],
        [-3, 0],
        [0, 15],
        [1, 130],
        [-1, 0],
        [-1000, -4432],
      ];

      wrongInputs.forEach((wrongInput) => {
        expect(() => board.receiveAttack(wrongInput)).toThrow(
          RangeError("The coordinates must be in range between 0 and 9!"),
        );
      });
    });

    test("if the cell is not occupied by a ship, adds the cell to missedCells", () => {
      board.receiveAttack([6, 6]);
      expect(board.attacked.missedCells.has(JSON.stringify([6, 6]))).toEqual(
        true,
      );
    });

    test("if the cell is occupied by a ship, adds the cell to attackedCells", () => {
      board.receiveAttack([3, 1]);
      expect(board.attacked.hitCells.has(JSON.stringify([3, 1]))).toEqual(true);
    });

    test("if the cell is occupied by a ship, removes the cell from the map and adds hit to the ship", () => {
      board.receiveAttack([3, 1]);
      expect(board.map.has(JSON.stringify([3, 1]))).toEqual(false);
      expect(board.map.get(JSON.stringify([3, 2])).hits).toEqual(1);
      expect(board.map.get(JSON.stringify([3, 0])).hits).toEqual(1);
    });

    test("if the cell has been attacked twice the size of the map and the number of hits remain", () => {
      board.receiveAttack([3, 1]);
      const initialMapSize = board.map.size;
      board.receiveAttack([3, 1]);
      expect(board.map.size).toEqual(initialMapSize);
      expect(board.map.get(JSON.stringify([3, 2])).hits).toEqual(1);
      expect(board.attacked.missedCells.has(JSON.stringify([3, 1]))).toEqual(
        false,
      );
    });
  });

  describe("placeShip(length, firstPoint, dir)", () => {
    test("adds the fleet to the map", () => {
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

    test.each([
      {
        dir: [0, 1],
        expectedCoords: [
          [4, 4],
          [4, 5],
          [4, 6],
        ],
      },
      {
        dir: [0, -1],
        expectedCoords: [
          [4, 4],
          [4, 3],
          [4, 2],
        ],
      },
      {
        dir: [1, 0],
        expectedCoords: [
          [4, 4],
          [5, 4],
          [6, 4],
        ],
      },
      {
        dir: [-1, 0],
        expectedCoords: [
          [4, 4],
          [3, 4],
          [2, 4],
        ],
      },
    ])(
      "adds a ship to the map according to the dir",
      ({ dir, expectedCoords }) => {
        board.placeShip(3, [4, 4], dir);
        expectedCoords.forEach((coord) =>
          expect(board.map.has(JSON.stringify(coord))).toEqual(true),
        );
      },
    );

    test("ships crossing leads to Error", () => {
      board.placeShip(4, [5, 5], [0, 1]);
      expect(() => board.placeShip(4, [4, 7], [1, 0])).toThrow(
        "The cell has already been visited!",
      );
      expect(board.map.has(JSON.stringify([4, 7]))).toEqual(false);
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
        [
          [1, 1],
          [1.5, 0.1],
        ],
        [
          [1, 2, 3],
          [2, 3, 1, 4, 5],
        ],
      ];

      wrongInputs.forEach((wrongInput) => {
        expect(() => board.placeShip(5, wrongInput[0], wrongInput[1])).toThrow(
          TypeError("Wrong type! Please correct pair of integers!"),
        );
      });
    });

    test("if firstPoint's coords are out of the board throw a RangeError", () => {
      const wrongInputs = [
        [10, 10],
        [100, 100],
        [-3, 0],
        [0, 15],
        [1, 130],
        [-1, 0],
        [-1000, -4432],
      ];

      wrongInputs.forEach((wrongInput) => {
        expect(() => board.placeShip(5, wrongInput, [0, 1])).toThrow(
          RangeError("The coordinates must be in range between 0 and 9!"),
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
        [1, 0],
      ];

      wrongInputs.forEach((wrongInput) => {
        expect(() => board.placeShip(5, [8, 2], wrongInput)).toThrow(
          RangeError("The coordinates must be in range between 0 and 9!"),
        );
      });
    });

    test("throws RangeError if dir vector is invalid (diagonal, zero, or jump)", () => {
      const invalidDirs = [
        [0, 0],
        [1, 1],
        [-1, -1],
        [1, -1],
        [-1, 1],
        [2, 0],
        [0, -2],
        [2, -1],
      ];

      invalidDirs.forEach((dir) => {
        expect(() => board.placeShip(2, [4, 4], dir)).toThrow(RangeError);
      });
    });
  });
});
