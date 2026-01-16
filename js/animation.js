/**
 * Animation Module
 * Handles animation loop, easing functions, and playback controls
 */

// Easing functions
const easingFunctions = {
    linear: (t) => t,

    'ease-in-out': (t) => {
        return t < 0.5
            ? 2 * t * t
            : 1 - Math.pow(-2 * t + 2, 2) / 2;
    },

    bounce: (t) => {
        const n1 = 7.5625;
        const d1 = 2.75;

        if (t < 1 / d1) {
            return n1 * t * t;
        } else if (t < 2 / d1) {
            return n1 * (t -= 1.5 / d1) * t + 0.75;
        } else if (t < 2.5 / d1) {
            return n1 * (t -= 2.25 / d1) * t + 0.9375;
        } else {
            return n1 * (t -= 2.625 / d1) * t + 0.984375;
        }
    }
};

/**
 * Animation Controller Class
 */
export class AnimationController {
    constructor(state, onUpdate) {
        this.state = state;
        this.onUpdate = onUpdate;
        this.isPlaying = false;
        this.animationId = null;
        this.lastTime = 0;

        // Animation state
        this.expansionPhase = 0; // 0 to 1 for full cycle
        this.rotationPhase = 0;

        // Bind UI elements
        this.playPauseBtn = document.getElementById('play-pause-btn');
        this.playIcon = this.playPauseBtn.querySelector('.play-icon');
        this.pauseIcon = this.playPauseBtn.querySelector('.pause-icon');
        this.btnText = this.playPauseBtn.querySelector('.btn-text');

        this.setupEventListeners();
    }

    setupEventListeners() {
        this.playPauseBtn.addEventListener('click', () => this.toggle());

        // Keyboard shortcut
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space' && !this.isInputFocused()) {
                e.preventDefault();
                this.toggle();
            }
        });
    }

    isInputFocused() {
        const activeElement = document.activeElement;
        return activeElement && (
            activeElement.tagName === 'INPUT' ||
            activeElement.tagName === 'TEXTAREA' ||
            activeElement.tagName === 'SELECT'
        );
    }

    toggle() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        if (this.isPlaying) return;

        this.isPlaying = true;
        this.lastTime = performance.now();
        this.updateUI();
        this.animate();
    }

    pause() {
        this.isPlaying = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
        this.updateUI();
    }

    updateUI() {
        if (this.isPlaying) {
            this.playIcon.style.display = 'none';
            this.pauseIcon.style.display = 'inline';
            this.btnText.textContent = 'Pause';
        } else {
            this.playIcon.style.display = 'inline';
            this.pauseIcon.style.display = 'none';
            this.btnText.textContent = 'Play';
        }
    }

    animate() {
        if (!this.isPlaying) return;

        const currentTime = performance.now();
        const deltaTime = (currentTime - this.lastTime) / 1000; // Convert to seconds
        this.lastTime = currentTime;

        let needsUpdate = false;

        // Animate expansion
        if (this.state.animateExpansion) {
            // Calculate cycle speed (default: 2 seconds per full cycle)
            const cycleSpeed = 0.5 * this.state.expansionSpeed;
            this.expansionPhase += deltaTime * cycleSpeed;

            if (this.expansionPhase > 1) {
                this.expansionPhase -= 1;
            }

            // Get eased value (ping-pong between min and max)
            const easingFn = easingFunctions[this.state.easing] || easingFunctions.linear;

            // Create a ping-pong effect
            let t = this.expansionPhase * 2; // 0 to 2
            if (t > 1) t = 2 - t; // 1 to 0

            const easedT = easingFn(t);

            // Map to expansion range
            const minExp = this.state.expansionMin;
            const maxExp = this.state.expansionMax;
            this.state.expansion = minExp + easedT * (maxExp - minExp);

            // Update the slider visually
            const slider = document.getElementById('expansion');
            const valueInput = document.getElementById('expansion-value');
            if (slider) slider.value = this.state.expansion;
            if (valueInput) valueInput.value = Math.round(this.state.expansion);

            needsUpdate = true;
        }

        // Animate rotation
        if (this.state.animateRotation) {
            const rotationSpeed = 30 * this.state.rotationSpeed; // degrees per second
            this.state.rotationY = (this.state.rotationY + deltaTime * rotationSpeed) % 360;

            // Update the slider visually
            const slider = document.getElementById('rotation-y');
            const valueInput = document.getElementById('rotation-y-value');
            if (slider) slider.value = this.state.rotationY;
            if (valueInput) valueInput.value = Math.round(this.state.rotationY);

            needsUpdate = true;
        }

        // Trigger re-render if anything changed
        if (needsUpdate) {
            this.onUpdate();
        }

        // Continue animation loop
        this.animationId = requestAnimationFrame(() => this.animate());
    }

    reset() {
        this.expansionPhase = 0;
        this.rotationPhase = 0;
    }
}
