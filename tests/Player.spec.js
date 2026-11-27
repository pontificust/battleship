import { beforeEach, describe, expect, test, jest } from "@jest/globals";
import { Gameboard } from "../src/modules/Gameboard.js";
import { Player } from "../src/modules/Player.js";

describe("Player", () => {
  let player1, player2, board1, board2;

  beforeEach(() => {
    const lengths = [2, 3, 3, 4, 5];
    board1 = new Gameboard();
    board2 = new Gameboard();
    player1 = new Player("player1", false, board1, board2);
    player2 = new Player("player2", true, board2, board1);

    lengths.forEach((length, idx) => {
      board1.placeShip(length, [idx * 2, 0], [0, 1]);
      board2.placeShip(length, [idx * 2, 0], [0, 1]);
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

    test("the next attacks after the successful hit will be in the adjacent cells", () => {
      const hitSpy = jest.fn();

      player1.enemyBoard.addEventListener("hit", hitSpy);
      while (hitSpy.mock.calls.length < 2) {
        player1.attack();
      }

      const attacks = [];
      hitSpy.mock.calls.forEach((call) => {
        attacks.push(call[0].detail.attackPoint);
      });

      const [x, y] = attacks[0];
      const [x1, y1] = attacks[1];

      expect(
        (Math.abs(x - x1) === 1 && Math.abs(y - y1) === 0) ||
          (Math.abs(x - x1) === 0 && Math.abs(y - y1) === 1),
      ).toEqual(true);
    });

    test("sinks a four-cell ship", () => {
      const hitSpy = jest.fn();

      player1.attack([6, 0]);
      player1.enemyBoard.addEventListener("hit", hitSpy);
      while (hitSpy.mock.calls.length < 3) {
        player1.attack();
      }

      expect(hitSpy.mock.calls[0][0].detail.attackedShip.isSunk()).toEqual(
        true,
      );
      expect(player1.score).toEqual(400);
    });

    test("sinks a five-cell ship placed in the center", () => {
      const hitSpy = jest.fn();

      player1.enemyBoard.placeShip(5, [3, 6], [1, 0]);

      player1.attack([6, 6]);
      player1.enemyBoard.addEventListener("hit", hitSpy);
      while (hitSpy.mock.calls.length < 4) {
        player1.attack();
      }

      expect(hitSpy.mock.calls[0][0].detail.attackedShip.isSunk()).toEqual(
        true,
      );
      expect(player1.score).toEqual(500);
    });

    test("sinks a three-cell ship placed at the edge", () => {
      const hitSpy = jest.fn();

      player1.enemyBoard.placeShip(3, [0, 6], [1, 0]);

      player1.attack([1,6]);
      player1.enemyBoard.addEventListener("hit", hitSpy);
      while (hitSpy.mock.calls.length < 2) {
        player1.attack();
      }

      expect(hitSpy.mock.calls[0][0].detail.attackedShip.isSunk()).toEqual(
        true,
      );
      expect(player1.score).toEqual(300);
    });

    test("don't visit missed or hit cells", () => {
      const hitSpy = jest.fn();

      player1.enemyBoard.receiveAttack([6, 7]);
      player1.enemyBoard.placeShip(5, [3, 6], [1, 0]);

      player1.attack([6,6]);
      player1.enemyBoard.addEventListener("hit", hitSpy);

      const attackSpy = jest.spyOn(player1.enemyBoard, "receiveAttack");
      while (hitSpy.mock.calls.length < 4) {
        player1.attack();
      }

      expect(attackSpy).not.toHaveBeenCalledWith([6,7]);
      expect(hitSpy.mock.calls[0][0].detail.attackedShip.isSunk()).toEqual(
        true,
      );
      expect(player1.score).toEqual(500);
    });

     test("sinks enemy's fleet", () => {
      const attackSpy = jest.spyOn(player1.enemyBoard, "receiveAttack");
      while (!player1.enemyBoard.isAllSunk()) {
        player1.attack();
      }

      expect(attackSpy.mock.calls.length <= 100).toEqual(true);
      expect(player1.score).toEqual(1700);
      expect(player1.enemyBoard.isAllSunk()).toEqual(true);
    });
  });
});
