import laserSound from "../assets/audio/laserLarge_000.ogg";
import metalSound from "../assets/audio/impactMetal_004.ogg";
import theme from "../assets/audio/theme.mp3";
import win from "../assets/audio/win.mp3";
import defeat from "../assets/audio/defeat.mp3";
import start from "../assets/audio/start.mp3";
import sunk from "../assets/audio/sunk.mp3";
import enemySunk from "../assets/audio/enemy-sunk.mp3";

export class GameController {
  constructor(Render, Player, Gameboard) {
    this.isOver = false;
    this.sounds = {
      laser: new Audio(laserSound),
      theme: new Audio(theme),
      btn: new Audio(metalSound),
      win: new Audio(win),
      defeat: new Audio(defeat),
      start: new Audio(start),
      sunk: new Audio(sunk),
      enemySunk: new Audio(enemySunk),
    };
    this.sounds.laser.volume = 0.85;
    this.sounds.win.volume = 0.85;
    this.sounds.defeat.volume = 0.85;
    this.sounds.start.volume = 0.85;
    this.sounds.sunk.volume = 0.85;
    this.sounds.enemySunk.volume = 0.85;
    this.sounds.theme.volume = 0.25;
    this.sounds.btn.volume = 0.4;
    this.currentSounds = [];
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
        this.isOver = true;
        if (this.realPlayer.enemyBoard === board) {
          this.playSfx(this.sounds.win);
          this.render.renderWin(true);
        } else {
          this.playSfx(this.sounds.defeat);
          this.render.renderWin(false);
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

      board.addEventListener("sunk", () => {
        if (this.realPlayer.enemyBoard === board) {
          this.playSfx(this.sounds.enemySunk);
          return;
        }
        this.playSfx(this.sounds.sunk);
      });
    });
    this.realPlayerBoard.randomPlaceFleet();
    this.computerPlayerBoard.randomPlaceFleet();
    this.players = [this.realPlayer, this.computerPlayer];

    this.resetGame = () => {
      this.isOver = false;
      this.players.forEach((player) => player.reset());
      this.boards.forEach((board) => {
        board.reset();
        board.randomPlaceFleet();
      });
      this.render.renderReset();
    };

    this.computerAttack = () => {
      if (this.isOver) return;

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
        resetBtn.classList.remove("off");
        if (this.isOver) return;
        computerBoardElement.classList.remove("off");
        autoBtn.classList.remove("off");

        this.render.renderTurn(true);
        this.playSfx(this.sounds.laser);
      }, 1000);
    };

    this.click = {
      attack: (e, isRandom) => {
        this.playSfx(this.sounds.laser);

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
        this.playSfx(this.sounds.btn);
        this.boards.forEach((board) => {
          board.reset();
          board.randomPlaceFleet();
        });
      },
      start: () => {
        this.playSfx(this.sounds.start);
        this.playSfx(this.sounds.theme);
        this.playSfx(this.sounds.btn);
        this.render.renderStart();
      },
      reset: () => {
        this.resetGame();
        this.playSfx(this.sounds.btn);
      },
      switchAudio: () => {
        this.playSfx(this.sounds.btn);
        Object.values(this.sounds).forEach((sound) => {
          sound.muted = sound.muted ? false : true;
        });
        Object.values(this.currentSounds).forEach((sound) => {
          sound.muted = sound.muted ? false : true;
        });
        this.render.renderMute();
      },
    };
  }
  playSfx(sound) {
    if (sound.muted || (!sound.paused && !sound.ended && sound.readyState > 2))
      return;
    const clone = sound.cloneNode();
    clone.volume = sound.volume;
    clone.play();
    this.currentSounds.push(clone);
  }
}
