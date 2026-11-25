export class Player {
  #oneHitCost = 100;
  #maxScore = 1700;
  constructor(name, isReal, board, enemyBoard) {
    this.name = name;
    this.isReal = isReal;
    this.board = board;
    this.enemyBoard = enemyBoard;
    this.enemyBoard.addEventListener("hit", this.addScore);
    this.score = 0;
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

  attack() {
    this.enemyBoard.receiveAttack(this.#randomAttack());
  }

  addScore = () => {
    if (this.score < this.#maxScore) this.score += this.#oneHitCost;
  };
}