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
        let isEnemy = false;
        if (this.realPlayer.enemyBoard === board) isEnemy = true;
        this.render.renderShip(e.detail, isEnemy);
      });

      board.addEventListener("fleetIsReady", () => {
        let isEnemy = false;
        if (this.realPlayer.enemyBoard === board) isEnemy = true;
        this.render.renderBoard(isEnemy);
      });

      board.addEventListener("allSunk", () => {
        if (this.realPlayer.enemyBoard === board) {
          this.realPlayer.isWin = true;
        } else {
          this.computerPlayer.isWin = true;
        }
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
    this.realPlayerBoard.randomPlaceFleet();
    this.computerPlayerBoard.randomPlaceFleet();
    this.players = [this.realPlayer, this.computerPlayer];

    this.resetGame = () => {
      this.players.forEach((player) => player.reset());
      this.boards.forEach((board) => {
        board.reset();
      });
      this.realPlayerBoard.randomPlaceFleet();
      this.computerPlayerBoard.randomPlaceFleet();
      this.render.reset();
    };

    this.computerAttack = () => {
      const computerBoardElement = document.querySelector(
        ".main__board-cells.enemy",
      );
      const autoBtn = document.querySelector("[data-id='auto']");
      const resetBtn = document.querySelector("[data-id='reset']");

      this.currentPlayer = this.computerPlayer;
      computerBoardElement.classList.add("off");
      autoBtn.classList.add("off");
      resetBtn.classList.add("off");
      this.render.renderTurn(false);
      setTimeout(() => {
        this.currentPlayer.attack();
        this.currentPlayer = this.realPlayer;
        computerBoardElement.classList.remove("off");
        autoBtn.classList.remove("off");
        resetBtn.classList.remove("off");

        this.render.renderTurn(true);
      }, 0);
    };

    this.click = {
      attack: (e, isRandom) => {
        if (this.realPlayer.isWin || this.computerPlayer.isWin) {
          if(this.realPlayer.isWin) {
            this.render.renderWin(true);
          } else {
            this.render.renderWin(false);
          }
          return;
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
      },
      randomize: () => {
        this.boards.forEach((board) => {
          board.reset();
          board.randomPlaceFleet();
        });
      },
      start: () => {
        this.render.renderStart();
      },
      reset: () => {
        this.render.renderReset();
      },
    };
  }
}
