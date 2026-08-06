// Core Physics, Double Jump, Camera Tracking & 10 Atmospheric Theme Renderer

class PlatformerGame {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        this.currentLevelIndex = 0;
        this.totalOrchidsCollected = 0;
        this.levelOrchidsCollected = 0;
        
        // Progressive Level Unlocking (Resets to Level 1 on page refresh / F5)
        localStorage.removeItem('maxUnlockedLevel');
        this.maxUnlockedLevel = 0;

        // Game State
        this.state = 'START'; // 'START', 'PLAYING', 'LEVEL_COMPLETE', 'FINALE'
        this.frameCounter = 0;
        this.cameraX = 0;

        // Player Attributes
        this.player = {
            x: 100,
            y: 400,
            w: 32,
            h: 44,
            vx: 0,
            vy: 0,
            speed: 5.5,
            jumpCount: 0,
            isFacingRight: true,
            isGrounded: false,
            walkFrame: 0
        };

        // Projectiles & Atmospheric Particles
        this.hearts = [];
        this.particles = [];
        this.ambientParticles = [];

        // Controls State
        this.keys = {
            left: false,
            right: false,
            jump: false,
            shoot: false
        };

        // HUD Elements
        this.levelDisplay = document.getElementById('level-display');
        this.orchidDisplay = document.getElementById('orchid-display');
        this.levelOrchidDisplay = document.getElementById('level-orchid-display');
        this.overlay = document.getElementById('game-overlay');
        this.startScreen = document.getElementById('start-screen');
        
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadLevel(0);
        this.updateLevelUI();
        
        // Game Loop
        const loop = () => {
            this.update();
            this.render();
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);
    }

    bindEvents() {
        // Keyboard Input
        window.addEventListener('keydown', (e) => {
            if (this.state !== 'PLAYING') return;

            if (e.code === 'KeyA' || e.code === 'ArrowLeft') this.keys.left = true;
            if (e.code === 'KeyD' || e.code === 'ArrowRight') this.keys.right = true;
            
            if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
                if (!this.keys.jump) {
                    this.jump();
                }
                this.keys.jump = true;
            }

            if (e.code === 'KeyX' || e.code === 'KeyK') {
                if (!this.keys.shoot) {
                    this.shootHeart();
                }
                this.keys.shoot = true;
            }
        });

        window.addEventListener('keyup', (e) => {
            if (e.code === 'KeyA' || e.code === 'ArrowLeft') this.keys.left = false;
            if (e.code === 'KeyD' || e.code === 'ArrowRight') this.keys.right = false;
            if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') this.keys.jump = false;
            if (e.code === 'KeyX' || e.code === 'KeyK') this.keys.shoot = false;
        });

        // UI Buttons & Level Select Dropdown
        const levelSelect = document.getElementById('level-select');
        if (levelSelect) {
            levelSelect.addEventListener('change', (e) => {
                const targetLevel = parseInt(e.target.value, 10);
                if (this.startScreen) this.startScreen.classList.add('overlay-hidden');
                if (this.overlay) this.overlay.classList.add('overlay-hidden');
                const finaleModal = document.getElementById('modal-finale');
                if (finaleModal) finaleModal.classList.add('hidden');
                
                this.loadLevel(targetLevel);
                this.state = 'PLAYING';
                gameAudio.startBGM();
            });
        }

        // Initial Splash Screen Start Button -> Launches Romantic Test!
        const splashStartBtn = document.getElementById('btn-splash-start');
        const splashScreen = document.getElementById('splash-screen');
        if (splashStartBtn) {
            splashStartBtn.addEventListener('click', () => {
                if (splashScreen) splashScreen.classList.add('overlay-hidden');
                gameAudio.startBGM();

                if (!this.quizManager) {
                    this.quizManager = new QuizManager(() => {
                        if (this.startScreen) this.startScreen.classList.remove('overlay-hidden');
                    });
                }
                this.quizManager.start();
            });
        }

        const startBtn = document.getElementById('btn-start-game');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                if (splashScreen) splashScreen.classList.add('overlay-hidden');
                if (this.startScreen) this.startScreen.classList.add('overlay-hidden');
                this.state = 'PLAYING';
                gameAudio.startBGM();
            });
        }

        const restartBtn = document.getElementById('btn-restart');
        if (restartBtn) {
            restartBtn.addEventListener('click', () => {
                this.loadLevel(this.currentLevelIndex);
            });
        }

        const nextBtn = document.getElementById('btn-next-level');
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (this.overlay) this.overlay.classList.add('overlay-hidden');
                if (this.currentLevelIndex < GAME_LEVELS.length - 1) {
                    this.loadLevel(this.currentLevelIndex + 1);
                    this.state = 'PLAYING';
                } else {
                    finaleManager.show();
                }
            });
        }

        // Love Letter Pickup OK Button
        const btnLetterOk = document.getElementById('btn-letter-ok');
        if (btnLetterOk) {
            btnLetterOk.addEventListener('click', () => {
                const letterModal = document.getElementById('modal-letter');
                if (letterModal) letterModal.classList.add('hidden');
                this.state = 'PLAYING';
            });
        }

        // Modals Toggle
        const helpModal = document.getElementById('modal-help');
        const helpBtn = document.getElementById('btn-help');
        if (helpBtn && helpModal) {
            helpBtn.addEventListener('click', () => {
                helpModal.classList.remove('hidden');
            });
        }

        const audioModal = document.getElementById('modal-audio');
        const audioBtn = document.getElementById('btn-audio');
        if (audioBtn && audioModal) {
            audioBtn.addEventListener('click', () => {
                audioModal.classList.remove('hidden');
            });
        }

        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', () => {
                if (helpModal) helpModal.classList.add('hidden');
                if (audioModal) audioModal.classList.add('hidden');
            });
        });

        // Audio Settings Buttons
        const btnToggleBGM = document.getElementById('btn-toggle-bgm');
        if (btnToggleBGM) {
            btnToggleBGM.addEventListener('click', () => {
                const active = gameAudio.toggleBGM();
                btnToggleBGM.innerText = active ? 'Açık' : 'Kapalı';
                btnToggleBGM.classList.toggle('active', active);
            });
        }

        const btnToggleSFX = document.getElementById('btn-toggle-sfx');
        if (btnToggleSFX) {
            btnToggleSFX.addEventListener('click', () => {
                const active = gameAudio.toggleSFX();
                btnToggleSFX.innerText = active ? 'Açık' : 'Kapalı';
                btnToggleSFX.classList.toggle('active', active);
            });
        }

        const customAudioInput = document.getElementById('custom-audio-input');
        if (customAudioInput) {
            customAudioInput.addEventListener('change', (e) => {
                if (e.target.files[0]) {
                    gameAudio.setCustomAudio(e.target.files[0]);
                    const nameDisp = document.getElementById('custom-audio-name');
                    if (nameDisp) nameDisp.innerText = `Oynatılıyor: ${e.target.files[0].name}`;
                }
            });
        }

        // Mobile Touch Controls
        const btnLeft = document.getElementById('btn-touch-left');
        const btnRight = document.getElementById('btn-touch-right');
        const btnJump = document.getElementById('btn-touch-flip');
        const btnAttack = document.getElementById('btn-touch-attack');

        const bindTouch = (elem, pressFn, releaseFn) => {
            if (!elem) return;
            elem.addEventListener('touchstart', (e) => { e.preventDefault(); pressFn(); });
            elem.addEventListener('touchend', (e) => { e.preventDefault(); releaseFn(); });
            elem.addEventListener('mousedown', pressFn);
            elem.addEventListener('mouseup', releaseFn);
        };

        bindTouch(btnLeft, () => this.keys.left = true, () => this.keys.left = false);
        bindTouch(btnRight, () => this.keys.right = true, () => this.keys.right = false);
        bindTouch(btnJump, () => { this.jump(); }, () => {});
        bindTouch(btnAttack, () => { this.shootHeart(); }, () => {});
    }

    loadLevel(index) {
        this.currentLevelIndex = index;
        const levelData = GAME_LEVELS[index];

        this.levelData = JSON.parse(JSON.stringify(levelData)); // Deep copy level data
        
        // Reset player
        this.player.x = this.levelData.playerStart.x;
        this.player.y = this.levelData.playerStart.y;
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.jumpCount = 0;
        this.player.isGrounded = false;

        this.cameraX = 0;
        this.levelOrchidsCollected = 0;
        this.hearts = [];
        this.particles = [];
        this.initAmbientParticles(this.levelData.bgTheme);

        this.updateHUD();
        this.updateLevelUI();
    }

    initAmbientParticles(theme) {
        this.ambientParticles = [];
        const count = 40;
        for (let i = 0; i < count; i++) {
            this.ambientParticles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 3 + 1,
                vx: (Math.random() - 0.5) * 0.8,
                vy: theme === 'sakura_garden' ? Math.random() * 1.5 + 0.5 : (Math.random() - 0.5) * 0.6,
                color: theme === 'sakura_garden' ? '#ffb3c6' : 
                       theme === 'enchanted_forest' ? '#52b788' : 
                       theme === 'crystal_cave' ? '#4cc9f0' : 
                       theme === 'eternal_garden' ? '#ffbe0b' : '#ffffff'
            });
        }
    }

    jump() {
        if (this.state !== 'PLAYING') return;

        if (this.player.jumpCount < 2) {
            // First jump vs Mid-air Double Jump
            this.player.vy = this.player.jumpCount === 0 ? -11 : -10;
            this.player.jumpCount++;
            this.player.isGrounded = false;
            gameAudio.playSFX('jump');

            // Double Jump Pink Burst Ring Effect
            const isDouble = this.player.jumpCount === 2;
            const particleColor = isDouble ? '#ff5e97' : 'rgba(255, 255, 255, 0.7)';
            
            for (let i = 0; i < (isDouble ? 12 : 6); i++) {
                this.particles.push({
                    x: this.player.x + this.player.w / 2,
                    y: this.player.y + this.player.h - 4,
                    vx: (Math.random() - 0.5) * (isDouble ? 7 : 4),
                    vy: isDouble ? (Math.random() - 0.5) * 5 : Math.random() * -2,
                    color: particleColor,
                    size: isDouble ? 4 : 3,
                    life: isDouble ? 25 : 15
                });
            }
        }
    }

    shootHeart() {
        if (this.state !== 'PLAYING') return;
        const dir = this.player.isFacingRight ? 1 : -1;
        this.hearts.push({
            x: this.player.x + (dir > 0 ? this.player.w : 0),
            y: this.player.y + 12,
            vx: dir * 9.5,
            vy: 0,
            life: 65
        });
        gameAudio.playSFX('shoot');
    }

    updateHUD() {
        if (this.levelDisplay) {
            this.levelDisplay.innerText = `${this.currentLevelIndex + 1} / 10`;
        }
        const levelSelect = document.getElementById('level-select');
        if (levelSelect) {
            levelSelect.value = this.currentLevelIndex;
        }
        if (this.orchidDisplay) {
            this.orchidDisplay.innerText = `🌸 ${this.totalOrchidsCollected} / 29`;
        }
        if (this.levelOrchidDisplay) {
            this.levelOrchidDisplay.innerText = `${this.levelOrchidsCollected} / ${this.levelData.orchidsRequired}`;
        }
    }

    update() {
        this.frameCounter++;
        if (this.state !== 'PLAYING') return;

        // Player Horizontal Movement
        if (this.keys.left) {
            this.player.vx = -this.player.speed;
            this.player.isFacingRight = false;
            this.player.walkFrame += 1;
        } else if (this.keys.right) {
            this.player.vx = this.player.speed;
            this.player.isFacingRight = true;
            this.player.walkFrame += 1;
        } else {
            this.player.vx *= 0.75; // Friction
        }

        // Gravity Physics
        this.player.vy += 0.46;
        this.player.vy = Math.min(10.5, this.player.vy);

        // Move Player X & Check Wall Collisions
        this.player.x += this.player.vx;
        this.levelData.platforms.forEach(p => {
            if (this.checkCollision(this.player, p)) {
                if (this.player.vx > 0) this.player.x = p.x - this.player.w;
                else if (this.player.vx < 0) this.player.x = p.x + p.w;
            }
        });

        // Move Player Y & Check Floor/Ceiling Collisions
        this.player.y += this.player.vy;
        this.player.isGrounded = false;

        this.levelData.platforms.forEach(p => {
            if (this.checkCollision(this.player, p)) {
                if (this.player.vy > 0) {
                    // Floor landing
                    this.player.y = p.y - this.player.h;
                    this.player.vy = 0;
                    this.player.isGrounded = true;
                    this.player.jumpCount = 0; // Reset double jump
                } else if (this.player.vy < 0) {
                    // Head hit ceiling
                    this.player.y = p.y + p.h;
                    this.player.vy = 0;
                }
            }
        });

        // Smooth Camera Tracking
        const targetCamX = this.player.x - this.canvas.width / 3;
        const maxCamX = this.levelData.width - this.canvas.width;
        this.cameraX += (Math.max(0, Math.min(targetCamX, maxCamX)) - this.cameraX) * 0.1;

        // Map Left Boundary
        if (this.player.x < 0) this.player.x = 0;

        // Fall out of level respawn
        if (this.player.y > this.canvas.height + 100) {
            this.respawnPlayer();
        }

        // Spikes Hazard Collision
        this.levelData.spikes.forEach(s => {
            if (this.checkCollision(this.player, s)) {
                this.respawnPlayer();
            }
        });

        // Enemies Update & Collision
        this.levelData.enemies.forEach(e => {
            e.x += e.speed;
            if (e.x < e.rangeX[0] || e.x > e.rangeX[1]) {
                e.speed *= -1;
            }

            // Player collision with enemy
            const eRect = { x: e.x, y: e.y, w: 32, h: 32 };
            if (this.checkCollision(this.player, eRect)) {
                // If landing onto enemy from above, pop enemy! Else restart
                if (this.player.vy > 1 && this.player.y + this.player.h - this.player.vy <= e.y + 12) {
                    this.popEnemy(e);
                    this.player.vy = -7.5; // Bounce off enemy
                    this.player.jumpCount = 0; // Refresh jump
                } else {
                    this.respawnPlayer();
                }
            }
        });

        // Hearts Projectiles Update
        for (let i = this.hearts.length - 1; i >= 0; i--) {
            const h = this.hearts[i];
            h.x += h.vx;
            h.life--;

            // Check collision with enemies
            this.levelData.enemies.forEach(e => {
                const eRect = { x: e.x, y: e.y, w: 32, h: 32 };
                if (this.checkCollision({ x: h.x, y: h.y, w: 12, h: 12 }, eRect)) {
                    this.popEnemy(e);
                    h.life = 0;
                }
            });

            if (h.life <= 0) {
                this.hearts.splice(i, 1);
            }
        }

        // Orchids Pickup
        for (let i = this.levelData.orchids.length - 1; i >= 0; i--) {
            const o = this.levelData.orchids[i];
            const oRect = { x: o.x - 4, y: o.y - 4, w: 32, h: 32 };
            if (this.checkCollision(this.player, oRect)) {
                this.levelData.orchids.splice(i, 1);
                this.levelOrchidsCollected++;
                this.totalOrchidsCollected++;
                gameAudio.playSFX('orchid');
                this.updateHUD();

                // Sparkle Effect
                for (let k = 0; k < 12; k++) {
                    this.particles.push({
                        x: o.x + 12,
                        y: o.y + 12,
                        vx: (Math.random() - 0.5) * 5,
                        vy: (Math.random() - 0.5) * 5,
                        color: '#ff70a6',
                        size: 3,
                        life: 30
                    });
                }
            }
        }

        // Love Letters Pickup Check
        if (this.levelData.letters) {
            for (let i = this.levelData.letters.length - 1; i >= 0; i--) {
                const l = this.levelData.letters[i];
                const lRect = { x: l.x - 6, y: l.y - 6, w: 40, h: 36 };
                if (this.checkCollision(this.player, lRect)) {
                    this.levelData.letters.splice(i, 1);
                    gameAudio.playSFX('level_complete');
                    
                    // Golden Sparkle Effect
                    for (let k = 0; k < 16; k++) {
                        this.particles.push({
                            x: l.x + 14,
                            y: l.y + 12,
                            vx: (Math.random() - 0.5) * 6,
                            vy: (Math.random() - 0.5) * 6,
                            color: '#ffbe0b',
                            size: 4,
                            life: 35
                        });
                    }

                    this.state = 'LETTER_POPUP';
                    const letterModal = document.getElementById('modal-letter');
                    if (letterModal) letterModal.classList.remove('hidden');
                }
            }
        }

        // Check Exit / Boyfriend Reached
        const bfPos = this.levelData.boyfriendPos;
        const bfRect = { x: bfPos.x, y: bfPos.y, w: 36, h: 48 };
        const isUnlocked = this.levelOrchidsCollected >= this.levelData.orchidsRequired;

        if (isUnlocked && this.checkCollision(this.player, bfRect)) {
            this.triggerLevelComplete();
        }

        // Particles Update
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.life--;
            if (p.life <= 0) this.particles.splice(i, 1);
        }

        // Ambient Particles Update
        this.ambientParticles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y > this.canvas.height) p.y = 0;
            if (p.x < 0) p.x = this.canvas.width;
            if (p.x > this.canvas.width) p.x = 0;
        });
    }

    respawnPlayer() {
        this.player.x = this.levelData.playerStart.x;
        this.player.y = this.levelData.playerStart.y;
        this.player.vx = 0;
        this.player.vy = 0;
        this.player.jumpCount = 0;
        this.player.isGrounded = false;
    }

    popEnemy(enemy) {
        const idx = this.levelData.enemies.indexOf(enemy);
        if (idx !== -1) {
            this.levelData.enemies.splice(idx, 1);
            gameAudio.playSFX('enemy_pop');

            // Confetti Explosion Particles
            const colors = ['#ff5e97', '#ffbe0b', '#4cc9f0', '#ffffff'];
            for (let i = 0; i < 18; i++) {
                this.particles.push({
                    x: enemy.x + 16,
                    y: enemy.y + 16,
                    vx: (Math.random() - 0.5) * 8,
                    vy: (Math.random() - 0.5) * 8,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    size: Math.random() * 4 + 2,
                    life: 35
                });
            }
        }
    }

    triggerLevelComplete() {
        this.state = 'LEVEL_COMPLETE';
        gameAudio.playSFX('level_complete');

        // Unlock next level progressively!
        if (this.currentLevelIndex + 1 > this.maxUnlockedLevel) {
            this.maxUnlockedLevel = Math.min(GAME_LEVELS.length - 1, this.currentLevelIndex + 1);
        }
        this.updateLevelUI();

        if (this.currentLevelIndex === GAME_LEVELS.length - 1) {
            // Grand Finale Level 10 completed!
            setTimeout(() => {
                finaleManager.show();
            }, 600);
        } else {
            // Standard level completion banner
            document.getElementById('overlay-title').innerText = `Bölüm ${this.currentLevelIndex + 1} Tamamlandı! 🎉`;
            document.getElementById('overlay-subtitle').innerText = `Harika! Sevginle tüm orkideleri topladın! 💕`;
            if (this.overlay) this.overlay.classList.remove('overlay-hidden');
        }
    }

    updateLevelUI() {
        const grid = document.getElementById('start-level-grid');
        const themeEmojis = ['🌅', '🌲', '☁️', '⭐', '🌸', '💎', '🌆', '🌌', '🏰', '🌸'];

        if (grid) {
            grid.innerHTML = '';
            GAME_LEVELS.forEach((lvl, idx) => {
                const card = document.createElement('div');
                const isUnlocked = idx <= this.maxUnlockedLevel;
                const isActive = idx === this.currentLevelIndex;

                card.className = `level-badge-card ${isUnlocked ? 'unlocked' : 'locked'} ${isActive ? 'active' : ''}`;
                card.innerHTML = `
                    <span class="badge-num">Bölüm ${idx + 1}</span>
                    <span class="badge-icon">${isUnlocked ? themeEmojis[idx] : '🔒'}</span>
                `;

                if (isUnlocked) {
                    card.addEventListener('click', () => {
                        this.loadLevel(idx);
                        if (this.startScreen) this.startScreen.classList.add('overlay-hidden');
                        if (this.overlay) this.overlay.classList.add('overlay-hidden');
                        this.state = 'PLAYING';
                        gameAudio.startBGM();
                    });
                }

                grid.appendChild(card);
            });
        }

        // Update header level select dropdown options
        const levelSelect = document.getElementById('level-select');
        if (levelSelect) {
            const options = levelSelect.options;
            for (let i = 0; i < options.length; i++) {
                const isUnlocked = i <= this.maxUnlockedLevel;
                options[i].disabled = !isUnlocked;
                options[i].text = isUnlocked ? `Bölüm ${i + 1} ${themeEmojis[i]}` : `Bölüm ${i + 1} 🔒 (Kilitli)`;
            }
            levelSelect.value = this.currentLevelIndex;
        }
    }

    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.w &&
               rect1.x + rect1.w > rect2.x &&
               rect1.y < rect2.y + rect2.h &&
               rect1.y + rect1.h > rect2.y;
    }

    render() {
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;
        const camX = this.cameraX;
        const theme = this.levelData ? this.levelData.bgTheme : 'sunset_beach';

        // 10 Distinct Background Vibe Themes
        let bgGrad;
        if (theme === 'sunset_beach') {
            bgGrad = ctx.createLinearGradient(0, 0, 0, h);
            bgGrad.addColorStop(0, '#f72585');
            bgGrad.addColorStop(0.5, '#7209b7');
            bgGrad.addColorStop(1, '#ff9e00');
        } else if (theme === 'enchanted_forest') {
            bgGrad = ctx.createLinearGradient(0, 0, 0, h);
            bgGrad.addColorStop(0, '#081c15');
            bgGrad.addColorStop(0.6, '#1b4332');
            bgGrad.addColorStop(1, '#2d6a4f');
        } else if (theme === 'pink_clouds') {
            bgGrad = ctx.createLinearGradient(0, 0, 0, h);
            bgGrad.addColorStop(0, '#ff9ebb');
            bgGrad.addColorStop(0.6, '#ffc6ff');
            bgGrad.addColorStop(1, '#e8ae4c');
        } else if (theme === 'starry_midnight') {
            bgGrad = ctx.createLinearGradient(0, 0, 0, h);
            bgGrad.addColorStop(0, '#03071e');
            bgGrad.addColorStop(0.7, '#0f172a');
            bgGrad.addColorStop(1, '#1e1b4b');
        } else if (theme === 'sakura_garden') {
            bgGrad = ctx.createLinearGradient(0, 0, 0, h);
            bgGrad.addColorStop(0, '#590d22');
            bgGrad.addColorStop(0.6, '#a4133c');
            bgGrad.addColorStop(1, '#ff85a1');
        } else if (theme === 'crystal_cave') {
            bgGrad = ctx.createLinearGradient(0, 0, 0, h);
            bgGrad.addColorStop(0, '#10002b');
            bgGrad.addColorStop(0.6, '#240046');
            bgGrad.addColorStop(1, '#3c096c');
        } else if (theme === 'golden_city') {
            bgGrad = ctx.createLinearGradient(0, 0, 0, h);
            bgGrad.addColorStop(0, '#2d00f7');
            bgGrad.addColorStop(0.5, '#8900f2');
            bgGrad.addColorStop(1, '#ffb703');
        } else if (theme === 'aurora_borealis') {
            bgGrad = ctx.createLinearGradient(0, 0, 0, h);
            bgGrad.addColorStop(0, '#051923');
            bgGrad.addColorStop(0.5, '#006466');
            bgGrad.addColorStop(1, '#4d194d');
        } else if (theme === 'sunset_castle') {
            bgGrad = ctx.createLinearGradient(0, 0, 0, h);
            bgGrad.addColorStop(0, '#3a0ca3');
            bgGrad.addColorStop(0.6, '#c77dff');
            bgGrad.addColorStop(1, '#ffb5a7');
        } else {
            // eternal_garden
            bgGrad = ctx.createLinearGradient(0, 0, 0, h);
            bgGrad.addColorStop(0, '#200116');
            bgGrad.addColorStop(0.5, '#6a040f');
            bgGrad.addColorStop(1, '#ffb703');
        }
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Draw Ambient Theme Particles (sakura petals, fireflies, stars)
        this.ambientParticles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
        });

        // Camera Offset World Rendering
        ctx.save();
        ctx.translate(-camX, 0);

        // Platform Colors based on Vibe
        let platformColor = '#2d1b4e';
        let trimColor = '#ff5e97';
        if (theme === 'enchanted_forest') { platformColor = '#1b4332'; trimColor = '#52b788'; }
        if (theme === 'crystal_cave') { platformColor = '#240046'; trimColor = '#4cc9f0'; }
        if (theme === 'golden_city') { platformColor = '#370617'; trimColor = '#ffb703'; }
        if (theme === 'sakura_garden') { platformColor = '#590d22'; trimColor = '#ffb3c6'; }

        // Draw Platforms
        this.levelData.platforms.forEach(p => {
            ctx.fillStyle = platformColor;
            ctx.fillRect(p.x, p.y, p.w, p.h);

            // Glowing trim on platform edge
            ctx.fillStyle = trimColor;
            ctx.fillRect(p.x, p.y, p.w, 4);
        });

        // Draw Spikes
        this.levelData.spikes.forEach(s => {
            ctx.fillStyle = '#e63946';
            const count = Math.floor(s.w / 16);
            for (let i = 0; i < count; i++) {
                ctx.beginPath();
                ctx.moveTo(s.x + i * 16, s.y + s.h);
                ctx.lineTo(s.x + i * 16 + 8, s.y);
                ctx.lineTo(s.x + i * 16 + 16, s.y + s.h);
                ctx.closePath();
                ctx.fill();
            }
        });

        // Draw Orchids
        this.levelData.orchids.forEach(o => {
            SpriteRenderer.drawOrchid(ctx, o.x, o.y, 24, 24, this.frameCounter);
        });

        // Draw Romantic Love Letters
        if (this.levelData.letters) {
            this.levelData.letters.forEach(l => {
                SpriteRenderer.drawLoveLetter(ctx, l.x, l.y, 28, 24, this.frameCounter);
            });
        }

        // Draw Enemies
        this.levelData.enemies.forEach(e => {
            SpriteRenderer.drawEnemy(ctx, e.type, e.x, e.y, 32, 32, this.frameCounter);
        });

        // Draw Boyfriend Target
        const bfPos = this.levelData.boyfriendPos;
        const isUnlocked = this.levelOrchidsCollected >= this.levelData.orchidsRequired;
        SpriteRenderer.drawBoy(ctx, bfPos.x, bfPos.y, 36, 48, true, isUnlocked, this.frameCounter);

        // Draw Player
        SpriteRenderer.drawGirl(
            ctx,
            this.player.x,
            this.player.y,
            this.player.w,
            this.player.h,
            this.player.isFacingRight,
            this.player.walkFrame,
            !this.player.isGrounded
        );

        // Draw Heart Projectiles
        this.hearts.forEach(h => {
            SpriteRenderer.drawHeart(ctx, h.x, h.y, 12);
        });

        // Draw Particles
        this.particles.forEach(p => {
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
        });

        ctx.restore();
    }
}

// Romantic Interactive Quiz Manager
class QuizManager {
    constructor(onComplete) {
        this.onComplete = onComplete;
        this.modal = document.getElementById('modal-quiz');
        this.titleEl = document.getElementById('quiz-title');
        this.msgBox = document.getElementById('quiz-msg-box');
        this.msgText = document.getElementById('quiz-msg-text');
        this.btnYes = document.getElementById('btn-quiz-yes');
        this.btnNo = document.getElementById('btn-quiz-no');

        this.currentStep = 'PREP';
        this.setupEvents();
    }

    setupEvents() {
        if (this.btnYes) {
            this.btnYes.addEventListener('click', () => this.handleAnswer(true));
        }
        if (this.btnNo) {
            this.btnNo.addEventListener('click', () => this.handleAnswer(false));
        }
    }

    start() {
        this.currentStep = 'PREP';
        if (this.modal) this.modal.classList.remove('hidden');
        this.renderStep();
    }

    renderStep() {
        if (this.msgBox) this.msgBox.classList.add('hidden');
        if (this.btnNo) this.btnNo.classList.add('hidden');

        if (this.currentStep === 'PREP') {
            if (this.titleEl) this.titleEl.innerText = "Oyuna başlamadan önce ufak bir test için hazır mısın?";
            if (this.btnYes) this.btnYes.innerText = "EVET 🌸";
        } 
        else if (this.currentStep === 'Q1') {
            if (this.titleEl) this.titleEl.innerText = "Seni gerçekten çok seviyorum biliyor musun?";
            if (this.btnYes) this.btnYes.innerText = "EVET BİLİYORUM 💕";
            if (this.btnNo) {
                this.btnNo.innerText = "HAYIR BİLMİYORUM 💔";
                this.btnNo.classList.remove('hidden');
            }
        } 
        else if (this.currentStep === 'Q1_EXPLANATION') {
            if (this.titleEl) this.titleEl.innerText = "💖 Bilmelisin ki...";
            if (this.msgText) this.msgText.innerText = "Seni çok seviyorum bu dünya üzerinde senden değerli kimse yok hayatımın en güzel detayı sensin. Bunu bil";
            if (this.msgBox) this.msgBox.classList.remove('hidden');
            if (this.btnYes) this.btnYes.innerText = "TAMAM 💕";
        } 
        else if (this.currentStep === 'Q2') {
            if (this.titleEl) this.titleEl.innerText = "Seni ne kadar çok özledim biliyor musun?";
            if (this.btnYes) this.btnYes.innerText = "EVET BİLİYORUM 💕";
            if (this.btnNo) {
                this.btnNo.innerText = "HAYIR BİLMİYORUM 💔";
                this.btnNo.classList.remove('hidden');
            }
        } 
        else if (this.currentStep === 'Q2_EXPLANATION') {
            if (this.titleEl) this.titleEl.innerText = "💖 Özlemim...";
            if (this.msgText) this.msgText.innerText = "Seni gerçekten hiç bir şeyi özlemediğim kadar çok özledim seni düşünmeden edemiyorum sana çok alıştım her günüm her saatim her saniyem seninle geçsin istiyorum. Seni gerçekten çok özledim.";
            if (this.msgBox) this.msgBox.classList.remove('hidden');
            if (this.btnYes) this.btnYes.innerText = "TAMAM 💕";
        } 
        else if (this.currentStep === 'Q3') {
            if (this.titleEl) this.titleEl.innerText = "Sen benim için ne kadar değerlisin biliyor musun?";
            if (this.btnYes) this.btnYes.innerText = "EVET BİLİYORUM 💕";
            if (this.btnNo) {
                this.btnNo.innerText = "HAYIR BİLMİYORUM 💔";
                this.btnNo.classList.remove('hidden');
            }
        } 
        else if (this.currentStep === 'Q3_EXPLANATION') {
            if (this.titleEl) this.titleEl.innerText = "💖 Benim Değerlim...";
            if (this.msgText) this.msgText.innerText = "Sen benim için çok değerlisin hayatımda hiç bir şey senin kadar değerli olmadı her şeyim sensin seni çok seviyorum iyi ki benim sevgilimsin. Ve çok güzelsin.";
            if (this.msgBox) this.msgBox.classList.remove('hidden');
            if (this.btnYes) this.btnYes.innerText = "TAMAM 💕";
        } 
        else if (this.currentStep === 'FINAL_READY') {
            if (this.titleEl) this.titleEl.innerText = "Oyuna artık başlayabilirsin seni çok seviyorum 🌸✨";
            if (this.btnYes) this.btnYes.innerText = "TAMAM 🚀";
        }
    }

    handleAnswer(isYes) {
        if (this.currentStep === 'PREP') {
            this.currentStep = 'Q1';
            this.renderStep();
        } 
        else if (this.currentStep === 'Q1') {
            if (isYes) {
                this.currentStep = 'Q2';
            } else {
                this.currentStep = 'Q1_EXPLANATION';
            }
            this.renderStep();
        } 
        else if (this.currentStep === 'Q1_EXPLANATION') {
            this.currentStep = 'Q2';
            this.renderStep();
        } 
        else if (this.currentStep === 'Q2') {
            if (isYes) {
                this.currentStep = 'Q3';
            } else {
                this.currentStep = 'Q2_EXPLANATION';
            }
            this.renderStep();
        } 
        else if (this.currentStep === 'Q2_EXPLANATION') {
            this.currentStep = 'Q3';
            this.renderStep();
        } 
        else if (this.currentStep === 'Q3') {
            if (isYes) {
                this.currentStep = 'FINAL_READY';
            } else {
                this.currentStep = 'Q3_EXPLANATION';
            }
            this.renderStep();
        } 
        else if (this.currentStep === 'Q3_EXPLANATION') {
            this.currentStep = 'FINAL_READY';
            this.renderStep();
        } 
        else if (this.currentStep === 'FINAL_READY') {
            if (this.modal) this.modal.classList.add('hidden');
            if (this.onComplete) this.onComplete();
        }
    }
}

// Initialize Game Instance safely regardless of script execution timing
const initGameInstance = () => {
    if (!window.gameInstance) {
        window.gameInstance = new PlatformerGame();
    }
};

if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', initGameInstance);
} else {
    initGameInstance();
}
