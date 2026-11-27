import { Gameboard } from "./Gameboard.js";

export class Player {
  #oneHitCost = 100;
  #maxScore = 1700;
  constructor(name, isReal, board, enemyBoard) {
    this.name = name;
    this.isReal = isReal;
    this.board = board;
    this.enemyBoard = enemyBoard;
    this.enemyBoard.addEventListener("hit", this.#hitHandler);
    this.enemyBoard.addEventListener("sunk", this.#attackReset);
    this.score = 0;
    this.attackStack = [];
    this.firstHit = null;
    this.rightAttackDir = null;
  }

  #checkCoord([x, y]) {
    const serializedCoord = JSON.stringify([x, y]);
    return (
      x >= 0 &&
      x <= 9 &&
      y >= 0 &&
      y <= 9 &&
      !(
        this.enemyBoard.attacked.hitCells.has(serializedCoord) ||
        this.enemyBoard.attacked.missedCells.has(serializedCoord)
      )
    );
  }

  #randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  #randomAttack() {
    let coordToAttack = [];
    const { hitCells, missedCells } = this.enemyBoard.attacked;

    while (
      hitCells.has(coordToAttack) ||
      missedCells.has(coordToAttack) ||
      coordToAttack.length === 0
    ) {
      coordToAttack = [this.#randomNumber(0, 9), this.#randomNumber(0, 9)];
    }
    return coordToAttack;
  }

  #hitHandler = () => {
    this.addScore();
  };

  #attackReset = () => {
    this.attackStack.length = 0;
    this.firstHit = null;
    this.rightAttackDir = null;
  };

  attack(testCoord) {
    const initialScore = this.score;
    if (!this.firstHit) {
      const dirs = [
        [-1, 0],
        [0, -1],
        [1, 0],
        [0, 1],
      ];
      const [x, y] = testCoord ?? this.#randomAttack();
      this.enemyBoard.receiveAttack([x, y]);
      if (this.score - initialScore > 0) {
        this.firstHit = [x, y];
        dirs.forEach(([dx, dy]) => {
          if (this.#checkCoord([x + dx, y + dy])) {
            this.attackStack.push([x + dx, y + dy]);
          }
        });
      }
      return;
    }

    this.enemyBoard.receiveAttack(this.attackStack.at(-1));

    if (!this.firstHit) return;
    const [x1, y1] = this.attackStack.pop();

    if (this.score - initialScore > 0 && this.rightAttackDir) {
      if (
        this.#checkCoord([
          x1 + this.rightAttackDir[0],
          y1 + this.rightAttackDir[1],
        ])
      )
        this.attackStack.push([
          x1 + this.rightAttackDir[0],
          y1 + this.rightAttackDir[1],
        ]);
    }

    if (this.score - initialScore > 0 && !this.rightAttackDir) {
      const [x, y] = this.firstHit;
      const dx = x1 - x;
      const dy = y1 - y;

      this.rightAttackDir = [dx, dy];
      this.attackStack.length = 0;
      if (this.#checkCoord([x1 + dx, y1 + dy])) {
        this.attackStack.push([x1 + dx, y1 + dy]);
      }
    }

    if (this.attackStack.length === 0 && this.rightAttackDir) {
      const [dx, dy] = this.rightAttackDir;
      this.rightAttackDir = [-dx, -dy];
      const [x, y] = this.firstHit;

      if (
        this.#checkCoord([
          x + this.rightAttackDir[0],
          y + this.rightAttackDir[1],
        ])
      ) {
        this.attackStack.push([
          x + this.rightAttackDir[0],
          y + this.rightAttackDir[1],
        ]);
        return;
      }
    }
  }

  addScore() {
    if (this.score < this.#maxScore) this.score += this.#oneHitCost;
  }
}

let player1, player2, board1, board2;

const lengths = [2, 3, 3, 4, 5];
board1 = new Gameboard();
board2 = new Gameboard();
player1 = new Player("player1", true, board1, board2);
player2 = new Player("player2", true, board2, board1);
player1.enemyBoard.placeShip(5, [3, 6], [1, 0]);

lengths.forEach((length, idx) => {
  board1.placeShip(length, [0 + idx, 0], [0, 1]);
  board2.placeShip(length, [0 + idx, 0], [0, 1]);
});

player1.attack([6, 6]);
player1.attack();
player1.attack();
player1.attack();
player1.attack();
