const SHIPS = [
  { name: "lambda-class-shuttle", length: 2 },
  { name: "tie-defender-squadron", length: 3 },
  { name: "interdictor-cruiser", length: 3 },
  { name: "victory-class-frigate", length: 4 },
  { name: "imperial-star-destroyer", length: 5 },
];

export class GameController {
  constructor(Render, Player, Gameboard) {
    this.isOver = false;
    this.isStart = false;
    this.render = new Render();
    this.realPlayerBoard = new Gameboard();
    this.computerPlayerBoard = new Gameboard();
    this.realPlayer = new Player(
      "John",
      true,
      this.realPlayerBoard,
      this.computerPlayerBoard,
    );
    this.computerPlayer = new Player(
      "AI",
      false,
      this.computerPlayerBoard,
      this.realPlayerBoard,
    );
    this.currentPlayer = this.realPlayer;
    this.boards = [this.realPlayerBoard, this.computerPlayerBoard];

    this.boards.forEach((board) => {
      board.addEventListener("placeShip", (e) => {
        this.render.renderShip(e.detail);
      });

      board.addEventListener("fleetIsReady", () => {
        let isEnemy = false;
        if (this.realPlayer.enemyBoard === board) isEnemy = true;
        this.render.renderBoard(isEnemy);
      });

      board.addEventListener("allSunk", () => {
        let isEnemy = false;
        if (this.realPlayer.enemyBoard === board) isEnemy = true;
        this.render.renderBoard(isEnemy);
      });

      board.addEventListener("hit", (e) => {
        let isEnemy = false;
        if (this.realPlayer.enemyBoard === board) isEnemy = true;

        this.render.renderAttack(e.detail, isEnemy, true);
        this.render.renderLog(e.detail, isEnemy, true);
        this.render.renderScore(this.realPlayer, this.computerPlayer);
        this.render.renderFleetHealth(isEnemy);
        this.render.renderShipHealth(isEnemy, e.detail.attackedShip);
        this.render.renderCurrentTarget(isEnemy, e.detail.attackedShip);
      });

      board.addEventListener("miss", (e) => {
        let isEnemy = false;
        if (this.realPlayer.enemyBoard === board) isEnemy = true;
        this.render.renderAttack(e.detail, isEnemy, false);
        this.render.renderLog(e.detail, isEnemy, false);
      });
    });
    SHIPS.forEach(({ name, length }, idx) => {
      this.computerPlayerBoard.placeShip(length, [idx * 2, 0], [0, 1], name);
      this.realPlayerBoard.placeShip(length, [idx * 2, 0], [0, 1], name);
    });
    this.players = [this.realPlayer, this.computerPlayer];

    this.resetGame = () => {
      this.players.forEach((player) => player.reset());
      this.boards.forEach((board) => {
        board.reset();
      });
      SHIPS.forEach(({ name, length }, idx) => {
        this.computerPlayerBoard.placeShip(length, [idx * 2, 0], [0, 1], name);
        this.realPlayerBoard.placeShip(length, [idx * 2, 0], [0, 1], name);
      });
      this.render.reset();
    };

    this.computerAttack = () => {
      const computerBoardElement = document.querySelector(
        ".main__board-cells.enemy",
      );
      this.currentPlayer = this.computerPlayer;
      computerBoardElement.classList.add("off");
      this.render.renderTurn(false);
      setTimeout(() => {
        this.currentPlayer.attack();
        this.currentPlayer = this.realPlayer;
        computerBoardElement.classList.remove("off");
        this.render.renderTurn(true);
      }, 30);
    };

    this.click = {
      attack: (e, isRandom) => {
        if (!this.isStart) {
          this.isStart = true;
        }

        
        if (isRandom) {
          this.currentPlayer.attack(null, isRandom);
          this.computerAttack();
          return;
        }
        const [x, y] = [
          +e.target.getAttribute("x"),
          +e.target.getAttribute("y"),
        ];
        this.currentPlayer.attack([x, y]);
        this.computerAttack();
        if (
          this.currentPlayer.score === 1700 ||
          this.computerPlayer.score === 1700
        ) {
          this.isOver = true;
          this.resetGame();
        }
      },
    };
    
  }
}
