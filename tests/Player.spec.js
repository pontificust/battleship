import { beforeEach, describe, expect, test, jest } from "@jest/globals";
import { Gameboard } from "../src/modules/Gameboard.js";
import { Player } from "../src/modules/Player.js";

describe("Player", () => {
  let player1, player2, board1, board2;

  beforeEach(() => {
    const lengths = [2, 3, 3, 4, 5];
    board1 = new Gameboard();
    board2 = new Gameboard();
    player1 = new Player("player1", true, board1, board2);
    player2 = new Player("player2", true, board2, board1);

    lengths.forEach((length, idx) => {
      board1.placeShip(length, [0 + idx, 0], [0, 1]);
      board2.placeShip(length, [0 + idx, 0], [0, 1]);
    });
  });

  describe("attack[cell]", () => {
    test("successful hit leads to increase of player's score", () => {
      expect(player1.score).toEqual(0);

      const hitSpy = jest.fn();

      player1.enemyBoard.addEventListener("hit", hitSpy);
      while (hitSpy.mock.calls.length === 0) {
        player1.attack();
      }
      expect(player1.score).toEqual(100);
    });

    test("successful hit leads to deletion of the cell from the board's map", () => {
      expect(player1.enemyBoard.map.size).toEqual(17);

      const hitSpy = jest.fn();

      player1.enemyBoard.addEventListener("hit", hitSpy);
      while (hitSpy.mock.calls.length === 0) {
        player1.attack();
      }
      expect(player1.enemyBoard.map.size).toEqual(16);
    });
  });
});
