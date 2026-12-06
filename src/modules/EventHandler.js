export class EventHandler {
    constructor(render) {
        this.render = render;
        this.renderShip = (e) => {
            this.render.renderShip(e.detail);
        };
        this.renderBoard = (isEnemy) => {
            this.render.renderBoard(isEnemy);
        };
        this.hitShip = (e, isEnemy) => {
            this.render.renderAttack(e.detail, isEnemy, true);
        };
        this.missAttack = (e, isEnemy) => {
            this.render.renderAttack(e.detail, isEnemy, false);
        };
        this.click = {
            attack: (e, player) => {
                const [x, y] = [+e.target.getAttribute("x"), +e.target.getAttribute("y")];
                player.attack([x,y]);
            },
        };
    }

}