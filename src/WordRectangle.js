import { Entity } from './Entity.js';

export class WordRectangle extends Entity {
    constructor(x, y, content, speed) {
        super(x, y, content, speed);
        this.width = 100;
        this.height = 40;
        this.color = `hsl(${Math.random() * 360}, 60%, 50%)`;
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);

        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.strokeRect(this.x - this.width / 2, this.y - this.height / 2, this.width, this.height);

        ctx.fillStyle = 'white';
        ctx.font = 'bold 20px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.content, this.x, this.y);

        this.drawError(ctx);
    }
}
