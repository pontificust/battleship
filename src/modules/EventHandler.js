export class EventHandler {
    constructor(render) {
        this.render = render;
        this.renderShip = (e) => {
            this.render.renderShip(e.detail);
        };
        this.renderBoard = (isEnemy) => {
            this.render.renderBoard(isEnemy);
        };
    }

}