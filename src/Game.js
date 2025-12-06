import { LEVELS, SCORES, WORDS_LEVEL, GROUND_HEIGHT, INPUT_THRESHOLD } from './constants.js';
import { Sphere } from './Sphere.js';
import { WordRectangle } from './WordRectangle.js';
import { Particle } from './Particle.js';

export class Game {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;

        this.entities = [];
        this.particles = [];
        this.score = 0;
        this.levelIndex = 0;
        this.itemsSpawnedInLevel = 0;
        this.lastSpawnTime = 0;
        this.isPlaying = false;
        this.lastSpawnTime = 0;
        this.isPlaying = false;
        this.animationId = null;
        this.lastTime = 0;
        this.lastInputTime = 0;
        this.isPaused = false;

        this.uiScore = document.getElementById('score');
        this.uiLevel = document.getElementById('level');
        this.uiMessage = document.getElementById('message-overlay');
        this.uiTitle = document.getElementById('message-title');
        this.uiSubtitle = document.getElementById('message-subtitle');

        window.addEventListener('resize', () => this.resize());
        window.addEventListener('keydown', (e) => this.handleInput(e));

        // Start screen
        this.showMessage('Teclas', 'Presiona cualquier tecla para comenzar');
    }

    resize() {
        this.width = window.innerWidth;
        this.height = window.innerHeight;
        this.canvas.width = this.width;
        this.canvas.height = this.height;
    }

    start() {
        if (this.isPlaying) return;

        this.isPlaying = true;
        this.score = 0;
        this.levelIndex = 0;
        this.entities = [];
        this.particles = [];
        this.itemsSpawnedInLevel = 0;
        this.lastSpawnTime = 0;
        this.lastTime = 0;

        this.updateUI();
        this.hideMessage();
        this.startLevel();

        this.loop(0);
    }

    startLevel() {
        this.itemsSpawnedInLevel = 0;
        this.updateUI();
    }

    loop(timestamp) {
        if (!this.isPlaying) return;

        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;

        this.update(deltaTime, timestamp);
        this.draw();

        this.animationId = requestAnimationFrame((t) => this.loop(t));
    }

    update(deltaTime, timestamp) {
        const currentLevel = LEVELS[this.levelIndex];

        // Spawning
        if (this.itemsSpawnedInLevel < currentLevel.totalItems) {
            if (timestamp - this.lastSpawnTime > currentLevel.spawnRate) {
                this.spawnEntity(currentLevel);
                this.lastSpawnTime = timestamp;
            }
        } else if (this.entities.length === 0) {
            // Level complete
            this.nextLevel();
        }

        // Update entities
        for (let i = this.entities.length - 1; i >= 0; i--) {
            const entity = this.entities[i];
            entity.update(deltaTime);

            // Ground collision
            if (!entity.inError && entity.y + entity.height / 2 >= this.height - GROUND_HEIGHT) {
                entity.triggerError();
                this.score -= SCORES.BOTTOM_PENALTY; // Or ERROR_PENALTY? Prompt says "restará 5 puntos" for both.
                this.updateUI();
            }

            // Remove if off screen or error timer done
            if (entity.y - entity.height / 2 > this.height || (entity.inError && entity.errorTimer <= 0)) {
                // If it was an error (ground hit), we already deducted points.
                // Just remove it.
                // Also spawn particles for ground hit
                if (entity.y + entity.height / 2 >= this.height - GROUND_HEIGHT) {
                    for (let j = 0; j < 10; j++) {
                        this.particles.push(new Particle(entity.x, entity.y, entity.color));
                    }
                }
                this.entities.splice(i, 1);
            }
        }

        // Update particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.update();
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }
    }

    spawnEntity(levelConfig) {
        const count = levelConfig.simultaneous || 1;

        for (let i = 0; i < count; i++) {
            if (this.itemsSpawnedInLevel >= levelConfig.totalItems) break;

            const x = Math.random() * (this.width - 100) + 50;
            const y = -50; // Start above screen

            // Calculate speed: pixels per ms
            // Duration is time to travel height. Speed = height / duration.
            // But update adds speed per frame. If we use pixels/frame, we assume 60fps?
            // Let's use pixels per update call (which is per frame).
            // Speed = (Height + 100) / (Duration / 16.66) approx.
            // Better: store speed as pixels/ms and multiply by deltaTime in Entity.
            // But Entity uses simple addition. Let's stick to simple per-frame speed for now or adjust.
            // The user said "4 seconds start to end".
            // Speed = Height / (Duration / 16.66)
            const speed = this.height / (levelConfig.duration / 16.66);

            let content;
            let entity;

            if (levelConfig.type === 'rectangle') {
                content = WORDS_LEVEL[Math.floor(Math.random() * WORDS_LEVEL.length)];
                entity = new WordRectangle(x, y, content, speed);
            } else {
                content = levelConfig.letters.charAt(Math.floor(Math.random() * levelConfig.letters.length));
                entity = new Sphere(x, y, content, speed);
            }

            this.entities.push(entity);
            this.itemsSpawnedInLevel++;
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Draw Ground
        this.ctx.fillStyle = '#333';
        this.ctx.fillRect(0, this.height - GROUND_HEIGHT, this.width, GROUND_HEIGHT);
        this.ctx.strokeStyle = '#555';
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.height - GROUND_HEIGHT);
        this.ctx.lineTo(this.width, this.height - GROUND_HEIGHT);
        this.ctx.stroke();

        this.entities.forEach(entity => entity.draw(this.ctx));
        this.particles.forEach(p => p.draw(this.ctx));
    }

    handleInput(e) {
        if (!this.isPlaying) {
            this.start();
            return;
        }

        if (e.code === 'Space') {
            this.togglePause();
            return;
        }

        if (this.isPaused) return;

        const key = e.key.toUpperCase();
        const now = Date.now();

        // Rapid fire check
        if (now - this.lastInputTime < INPUT_THRESHOLD) {
            this.triggerGlobalError();
            return;
        }
        this.lastInputTime = now;

        // Find matching entity
        // Prioritize lowest entity (closest to bottom)? Or just any?
        // Let's find the one closest to bottom that matches.
        let bestMatchIndex = -1;
        let maxY = -Infinity;

        for (let i = 0; i < this.entities.length; i++) {
            const entity = this.entities[i];
            let match = false;

            if (entity instanceof WordRectangle) {
                // For words, we might need to type the whole word.
                // But the requirement says "rectángulos con palabras de 2 o 3 letras".
                // "Cuando el usuario oprina en el teclado la letra correspondiente..."
                // Wait, for words, do we type the whole word?
                // "Nivel 5: Ya no caerán esferas. Ahora caerán rectángulos con palabras de 2 o 3 letras."
                // It doesn't explicitly say how to clear them. Usually typing games require typing the whole word.
                // But the prompt says "Cuando el usuario oprina en el teclado la letra correspondiente, la esfera reventará".
                // For Level 5, it implies typing the word.
                // Let's assume we need to type the first letter, then next, etc.
                // OR maybe just typing the word clears it?
                // Let's implement: Type the first letter of the word to damage it?
                // Or maybe just type the letters in order.
                // Let's simplify: If it's a word, we need to type the letters in sequence.
                // But `Entity` only has `content`.
                // Let's assume for now we match the FIRST letter of the content.
                // If matched, remove first letter. If empty, destroy.
                if (entity.content.startsWith(key)) {
                    match = true;
                }
            } else {
                if (entity.content === key) {
                    match = true;
                }
            }

            if (match) {
                if (entity.y > maxY) {
                    maxY = entity.y;
                    bestMatchIndex = i;
                }
            }
        }

        if (bestMatchIndex !== -1) {
            const entity = this.entities[bestMatchIndex];

            if (entity instanceof WordRectangle) {
                // Remove first char
                entity.content = entity.content.substring(1);
                if (entity.content.length === 0) {
                    this.destroyEntity(bestMatchIndex);
                }
            } else {
                this.destroyEntity(bestMatchIndex);
            }
        } else {
            // Wrong key
            this.triggerGlobalError();
        }
    }

    triggerGlobalError() {
        this.score -= SCORES.ERROR_PENALTY;
        this.updateUI(false);

        // Show error on lowest entity
        let lowestEntity = null;
        let maxY = -Infinity;

        this.entities.forEach(entity => {
            if (!entity.inError && entity.y > maxY) {
                maxY = entity.y;
                lowestEntity = entity;
            }
        });

        if (lowestEntity) {
            lowestEntity.triggerError();
        }
    }

    destroyEntity(index) {
        const entity = this.entities[index];

        // Calculate score based on height
        // "si es iniciando la pantalla, le dará 10 puntos, y así proporcionalmente hasta abajo"
        // Top (y=0) -> 10 points. Bottom (y=height) -> ?
        // Wait, "iniciando la pantalla" usually means top.
        // "proporcionalmente hasta abajo". Maybe 0 at bottom?
        // Let's say: Score = 10 * (1 - y / height).
        const heightFactor = Math.max(0, 1 - entity.y / this.height);
        const points = Math.ceil(SCORES.TOP_HIT * heightFactor);

        // Spawn particles
        for (let i = 0; i < 10; i++) {
            this.particles.push(new Particle(entity.x, entity.y, entity.color));
        }

        this.score += points;
        this.entities.splice(index, 1);
        this.updateUI(true);
    }

    nextLevel() {
        this.levelIndex++;
        if (this.levelIndex >= LEVELS.length) {
            this.victory();
        } else {
            this.startLevel();
        }
    }

    victory() {
        this.isPlaying = false;
        cancelAnimationFrame(this.animationId);
        this.showMessage('¡Victoria!', `Puntuación final: ${this.score}`);
    }

    gameOver() {
        this.isPlaying = false;
        cancelAnimationFrame(this.animationId);
        this.showMessage('Game Over', `Puntuación final: ${this.score}`);
    }

    updateUI(isHit) {
        this.uiScore.textContent = this.score;
        this.uiLevel.textContent = this.levelIndex + 1;

        if (isHit === true) {
            this.uiScore.classList.add('score-hit');
            setTimeout(() => this.uiScore.classList.remove('score-hit'), 200);
        } else if (isHit === false) {
            this.uiScore.classList.add('score-error');
            setTimeout(() => this.uiScore.classList.remove('score-error'), 200);
        }
    }

    togglePause() {
        this.isPaused = !this.isPaused;
        if (this.isPaused) {
            this.showMessage('Juego Pausado', 'Presione Espacio para continuar');
            cancelAnimationFrame(this.animationId);
        } else {
            this.hideMessage();
            this.lastTime = performance.now();
            this.loop(this.lastTime);
        }
    }

    showMessage(title, subtitle) {
        this.uiTitle.textContent = title;
        this.uiSubtitle.textContent = subtitle;
        this.uiMessage.classList.remove('hidden');
    }

    hideMessage() {
        this.uiMessage.classList.add('hidden');
    }
}
