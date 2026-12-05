export class EventHandler {
    constructor(render) {
        this.render = render;
        this.placeShip = (e) => {
            console.log(render);
            this.render.renderShip(e.detail);
        };
    }

}