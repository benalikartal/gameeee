// Web Audio API Sound Engine for 29 Orchids Game

class SoundEngine {
    constructor() {
        this.ctx = null;
        this.sfxEnabled = true;
        this.bgmEnabled = true;
        this.bgmTimer = null;
        this.customAudio = null;
        this.bgmStep = 0;
        
        // Romantic music box melody notes (frequencies in Hz)
        this.melodyChords = [
            [261.63, 329.63, 392.00, 523.25], // C Major (C4, E4, G4, C5)
            [220.00, 261.63, 329.63, 440.00], // A Minor (A3, C4, E4, A4)
            [174.61, 220.00, 261.63, 349.23], // F Major (F3, A3, C4, F4)
            [196.00, 246.94, 293.66, 392.00]  // G Major (G3, B3, D4, G4)
        ];
    }

    init() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    playSFX(type, param = null) {
        if (!this.sfxEnabled) return;
        this.init();
        if (!this.ctx) return;

        const now = this.ctx.currentTime;

        if (type === 'jump') {
            // Pleasant Jump sound - rising frequency sweep
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            
            osc.frequency.setValueAtTime(280, now);
            osc.frequency.exponentialRampToValueAtTime(560, now + 0.16);

            gain.gain.setValueAtTime(0.22, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now);
            osc.stop(now + 0.16);
        }
        else if (type === 'orchid') {
            // Sparkling orchid chime - 4 quick notes
            const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
            notes.forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + idx * 0.05);

                gain.gain.setValueAtTime(0.18, now + idx * 0.05);
                gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.25);

                osc.connect(gain);
                gain.connect(this.ctx.destination);

                osc.start(now + idx * 0.05);
                osc.stop(now + idx * 0.05 + 0.25);
            });
        }
        else if (type === 'shoot') {
            // Heart attack sound - soft cute laser/pop
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';

            osc.frequency.setValueAtTime(600, now);
            osc.frequency.exponentialRampToValueAtTime(300, now + 0.12);

            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now);
            osc.stop(now + 0.12);
        }
        else if (type === 'enemy_pop') {
            // Enemy confetti pop sound
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'square';

            osc.frequency.setValueAtTime(200, now);
            osc.frequency.exponentialRampToValueAtTime(80, now + 0.15);

            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now);
            osc.stop(now + 0.15);
        }
        else if (type === 'level_complete') {
            // Victory fanfare
            const fanfare = [523.25, 659.25, 783.99, 1046.50, 1318.51];
            fanfare.forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';

                const time = now + idx * 0.12;
                osc.frequency.setValueAtTime(freq, time);

                gain.gain.setValueAtTime(0.25, time);
                gain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);

                osc.connect(gain);
                gain.connect(this.ctx.destination);

                osc.start(time);
                osc.stop(time + 0.4);
            });
        }
    }

    startBGM() {
        if (!this.bgmEnabled) return;
        this.init();

        if (this.customAudio) {
            this.customAudio.play();
            return;
        }

        if (this.bgmTimer) return;

        // Play romantic music box synth sequence
        this.bgmStep = 0;
        const playNextStep = () => {
            if (!this.bgmEnabled || this.customAudio) return;
            
            const chordIndex = Math.floor(this.bgmStep / 4) % this.melodyChords.length;
            const noteIndex = this.bgmStep % 4;
            const freq = this.melodyChords[chordIndex][noteIndex];

            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);

            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

            osc.connect(gain);
            gain.connect(this.ctx.destination);

            osc.start(now);
            osc.stop(now + 0.6);

            this.bgmStep++;
            this.bgmTimer = setTimeout(playNextStep, 380);
        };

        playNextStep();
    }

    stopBGM() {
        if (this.bgmTimer) {
            clearTimeout(this.bgmTimer);
            this.bgmTimer = null;
        }
        if (this.customAudio) {
            this.customAudio.pause();
        }
    }

    toggleBGM() {
        this.bgmEnabled = !this.bgmEnabled;
        if (this.bgmEnabled) {
            this.startBGM();
        } else {
            this.stopBGM();
        }
        return this.bgmEnabled;
    }

    toggleSFX() {
        this.sfxEnabled = !this.sfxEnabled;
        return this.sfxEnabled;
    }

    setCustomAudio(file) {
        if (this.customAudio) {
            this.customAudio.pause();
            this.customAudio = null;
        }
        const url = URL.createObjectURL(file);
        this.customAudio = new Audio(url);
        this.customAudio.loop = true;
        
        if (this.bgmEnabled) {
            this.stopBGM();
            this.customAudio.play();
        }
    }
}

const gameAudio = new SoundEngine();
