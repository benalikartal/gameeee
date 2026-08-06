// Grand Finale Celebration & Customization Logic

class FinaleManager {
    constructor() {
        this.modal = document.getElementById('modal-finale');
        this.letterContent = document.getElementById('letter-content');
        this.letterEditor = document.getElementById('letter-editor');
        this.btnEditLetter = document.getElementById('btn-edit-letter');
        this.dateInput = document.getElementById('date-input');
        this.dateTitle = document.getElementById('finale-date-title');
        this.btnReplay = document.getElementById('btn-replay-game');
        
        this.isEditingLetter = false;
        this.setupListeners();
    }

    setupListeners() {
        // Replay Game Button
        if (this.btnReplay) {
            this.btnReplay.addEventListener('click', () => {
                this.hide();
                if (window.gameInstance) {
                    window.gameInstance.loadLevel(0);
                }
            });
        }
    }

    show() {
        if (this.modal) {
            this.modal.classList.remove('hidden');
            gameAudio.playSFX('level_complete');
        }
    }

    hide() {
        if (this.modal) {
            this.modal.classList.add('hidden');
        }
    }
}

const finaleManager = new FinaleManager();
