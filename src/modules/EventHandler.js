export class EventHandler {
    constructor(render) {
        this.render = render;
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
        this.click = {
            attack: (e, player, isRandom) => {
                if(isRandom) {
                    player.attack(null, isRandom);
                    return;
                }
                const [x, y] = [+e.target.getAttribute("x"), +e.target.getAttribute("y")];
                player.attack([x,y]);
            }, 
        };
    }

}