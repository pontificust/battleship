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
    this.boards = [this.realPlayerBoard, this.computerPlayerBoard];
    this.renderShip = (e) => {
      this.render.renderShip(e.detail);
    };
    this.renderBoard = (isEnemy) => {
      this.render.renderBoard(isEnemy);
    };
    this.renderAttack = (e, isEnemy, isHit) => {
      this.render.renderAttack(e.detail, isEnemy, isHit);
      this.render.renderLog(e.detail, isEnemy, isHit);
    };

    this.boards.forEach((board) => {
      board.addEventListener("placeShip", (e) => {
        this.renderShip(e);
      });

      board.addEventListener("fleetIsReady", () => {
        let isEnemy = false;
        if (this.realPlayer.enemyBoard === board) isEnemy = true;
        this.renderBoard(isEnemy);
      });

      board.addEventListener("hit", (e) => {
        let isEnemy = false;
        if (this.realPlayer.enemyBoard === board) isEnemy = true;
        this.renderAttack(e, isEnemy, true);
      });

      board.addEventListener("miss", (e) => {
        let isEnemy = false;
        if (this.realPlayer.enemyBoard === board) isEnemy = true;
        this.renderAttack(e, isEnemy, false);
      });
    });
    SHIPS.forEach(({ name, length }, idx) => {
      this.computerPlayerBoard.placeShip(length, [idx * 2, 0], [0, 1], name);
      this.realPlayerBoard.placeShip(length, [idx * 2, 0], [0, 1], name);
    });

    this.click = {
      attack: (e, isRandom) => {
        if (isRandom) {
          this.realPlayer.attack(null, isRandom);
          return;
        }
        const [x, y] = [
          +e.target.getAttribute("x"),
          +e.target.getAttribute("y"),
        ];
        this.realPlayer.attack([x, y]);
      },
    };
  }
}
