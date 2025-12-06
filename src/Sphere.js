import { Entity } from './Entity.js';

export class Sphere extends Entity {
    constructor(x, y, content, speed) {
        super(x, y, content, speed);
        this.radius = 30;
        this.width = this.radius * 2;
        this.height = this.radius * 2;
        this.color = `hsl(${Math.random() * 360}, 70%, 60%)`;
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.closePath();

        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.content, this.x, this.y);

        this.drawError(ctx);
    }
}
