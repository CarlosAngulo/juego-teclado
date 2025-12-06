export class Entity {
    constructor(x, y, content, speed) {
        this.x = x;
        this.y = y;
        this.content = content;
        this.speed = speed;
        this.isDead = false;
        this.width = 0; // To be set by subclasses
        this.height = 0; // To be set by subclasses
        this.inError = false;
        this.errorTimer = 0;
    }

    triggerError() {
        this.inError = true;
        this.errorTimer = 30; // Frames to show error
    }

    update(deltaTime) {
        // Speed is in pixels per frame (approx), but we should use deltaTime for smooth movement if possible.
        // However, the requirement said "speed slow (4 seconds start to end)".
        // If we assume 60fps, 4 seconds = 240 frames. Screen height / 240 = pixels per frame.
        // We will use the passed speed as pixels per frame for simplicity, or adjust in Game loop.
        this.y += this.speed;

        if (this.inError) {
            this.errorTimer--;
            if (this.errorTimer <= 0) {
                this.inError = false;
            }
        }
    }

    draw(ctx) {
        // Override in subclasses
    }

    drawError(ctx) {
        if (!this.inError) return;

        ctx.save();
        ctx.strokeStyle = 'red';
        ctx.lineWidth = 5;
        ctx.beginPath();
        // Draw X centered on entity
        const size = Math.min(this.width, this.height) * 0.8;
        ctx.moveTo(this.x - size / 2, this.y - size / 2);
        ctx.lineTo(this.x + size / 2, this.y + size / 2);
        ctx.moveTo(this.x + size / 2, this.y - size / 2);
        ctx.lineTo(this.x - size / 2, this.y + size / 2);
        ctx.stroke();
        ctx.restore();
    }

    draw(ctx) {
        // Override in subclasses
    }

    isOffScreen(gameHeight) {
        return this.y - this.height / 2 > gameHeight; // Check if top of object passed bottom of screen
    }
}
