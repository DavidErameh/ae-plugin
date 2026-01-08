class QuickSwitcher {
    constructor(containerId, presetManager) {
        this.container = document.getElementById(containerId);
        this.presetManager = presetManager;
        this.isVisible = false;
        this.presets = [];
        this.activeIndex = 0;
        this.selectedLayerCount = 0;
        
        // Auto-hide timer
        this.hideTimer = null;
        
        this.init();
    }

    init() {
        if(!this.container) return;
        
        // Initial Render (Hidden)
        this.container.innerHTML = `
            <div id="qs-hud" class="qs-hud">
                <div class="qs-header">
                    <span class="qs-title">QUICK PRESETS</span>
                    <span class="qs-count" id="qsLayerCount">0 Layers</span>
                </div>
                <div class="qs-carousel">
                    <button class="qs-nav-btn" id="qsPrevBtn">&lt;</button>
                    <div class="qs-cards-container" id="qsCards">
                        <!-- Cards go here -->
                    </div>
                    <button class="qs-nav-btn" id="qsNextBtn">&gt;</button>
                </div>
                <div class="qs-footer">Shift + Arrows to Navigate • Enter to Apply</div>
            </div>
            <style>
                .qs-hud {
                    position: absolute;
                    bottom: 24px;
                    left: 50%;
                    transform: translateX(-50%);
                    background-color: var(--bg-panel, #2c2c2c);
                    border: 1px solid var(--border-medium, #4a4a4a);
                    box-shadow: 0 8px 16px rgba(0,0,0,0.5);
                    border-radius: 4px;
                    padding: 8px 12px;
                    width: 320px;
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    z-index: 200;
                    opacity: 0;
                    transition: opacity 0.2s ease, transform 0.2s ease;
                    pointer-events: none; /* click-through when hidden */
                }
                .qs-hud.visible {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                    pointer-events: all;
                }
                .qs-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                .qs-title {
                    font-size: 10px;
                    color: var(--text-secondary, #b0b0b0);
                    font-weight: 600;
                    letter-spacing: 0.5px;
                }
                .qs-count {
                    font-size: 10px;
                    color: var(--accent-blue, #00a4ff);
                }
                .qs-carousel {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    justify-content: center;
                }
                .qs-cards-container {
                    display: flex;
                    gap: 8px;
                    overflow: hidden;
                    width: 260px; /* 3 cards approx */
                    justify-content: center;
                }
                .qs-card {
                    width: 80px;
                    height: 60px;
                    background: var(--bg-card, #323232);
                    border: 1px solid var(--border-subtle, #3a3a3a);
                    border-radius: 4px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 12px;
                    color: var(--text-primary, #fff);
                    cursor: pointer;
                    flex-shrink: 0;
                    transition: all 0.1s ease;
                }
                .qs-card.active {
                    border: 2px solid var(--accent-blue, #00a4ff);
                    transform: scale(1.05);
                    box-shadow: 0 0 8px rgba(0, 164, 255, 0.3);
                }
                .qs-nav-btn {
                    background: none;
                    border: none;
                    color: var(--text-secondary, #b0b0b0);
                    cursor: pointer;
                    font-weight: bold;
                }
                .qs-nav-btn:hover {
                    color: #fff;
                }
                .qs-footer {
                    font-size: 9px;
                    color: var(--text-hint, #666);
                    text-align: center;
                }
            </style>
        `;

        this.hud = this.container.querySelector('#qs-hud');
        
        // Listeners
        document.getElementById('qsPrevBtn').addEventListener('click', () => this.navigate(-1));
        document.getElementById('qsNextBtn').addEventListener('click', () => this.navigate(1));
        
        // Keyboard Support
        window.addEventListener('keydown', (e) => this.handleKey(e));
    }

    show(layerCount) {
        if (layerCount <= 0) {
            this.hide();
            return;
        }
        
        this.selectedLayerCount = layerCount;
        document.getElementById('qsLayerCount').textContent = `${layerCount} Layer${layerCount > 1 ? 's' : ''}`;
        
        if (!this.isVisible) {
            this.isVisible = true;
            this.hud.classList.add('visible');
            this.refreshPresets();
        }
        
        this.resetHideTimer();
    }

    hide() {
        this.isVisible = false;
        this.hud.classList.remove('visible');
    }

    resetHideTimer() {
        if (this.hideTimer) clearTimeout(this.hideTimer);
        this.hideTimer = setTimeout(() => this.hide(), 4000); // 4s idle hide
    }

    refreshPresets() {
        // Prepare list (Trendings + Users)
        // For carousel, we might want a flat list
        const trending = this.presetManager.presets.trending || [];
        const user = this.presetManager.presets.user || [];
        this.presets = [...trending, ...user];
        
        this.renderCarousel();
    }

    renderCarousel() {
        const container = document.getElementById('qsCards');
        container.innerHTML = '';
        
        // Logic: Show 3 cards centered around activeIndex
        // Ideally we show Previous, Current, Next
        // Simple implementation: Render 3 items based on modulo
        
        const indices = [
            this.activeIndex - 1, 
            this.activeIndex, 
            this.activeIndex + 1
        ];

        indices.forEach((idx, i) => {
            // Circular wrap
            let safeIdx = idx;
            if (safeIdx < 0) safeIdx = this.presets.length - 1;
            if (safeIdx >= this.presets.length) safeIdx = 0;
            
            const preset = this.presets[safeIdx];
            if(!preset) return;

            const card = document.createElement('div');
            card.className = `qs-card ${i === 1 ? 'active' : ''}`; // Middle is active
            card.textContent = preset.name; // Preview text
            
            if(i === 1) {
                card.onclick = () => this.apply();
            } else {
                card.onclick = () => {
                    this.activeIndex = safeIdx;
                    this.renderCarousel();
                    this.resetHideTimer();
                };
            }
            container.appendChild(card);
        });
    }

    navigate(direction) {
        if(!this.isVisible) return;
        
        this.activeIndex += direction;
        // Wrap
        if (this.activeIndex < 0) this.activeIndex = this.presets.length - 1;
        if (this.activeIndex >= this.presets.length) this.activeIndex = 0;
        
        this.renderCarousel();
        this.resetHideTimer();
    }

    handleKey(e) {
        // Shift + Arrow Left/Right
        if (e.shiftKey && this.isVisible) {
            if (e.key === 'ArrowLeft') {
                this.navigate(-1);
                e.preventDefault();
            }
            if (e.key === 'ArrowRight') {
                this.navigate(1);
                e.preventDefault();
            }
        }
        
        // Enter to apply
        if (e.key === 'Enter' && this.isVisible) {
            this.apply();
            e.preventDefault();
        }
    }

    async apply() {
        const preset = this.presets[this.activeIndex];
        if(!preset) return;
        
        // Trigger Application
        console.log('Quick Apply:', preset.name);
        
        // Visual feedback
        const activeCard = this.container.querySelector('.qs-card.active');
        if(activeCard) {
            activeCard.style.borderColor = 'var(--success, #66bb6a)';
            activeCard.textContent = 'Applied!';
        }

        // Call global function or event
        // We'll dispatch a custom event that app.js listens to
        window.dispatchEvent(new CustomEvent('quick-apply-preset', { detail: preset }));
        
        // Close after short delay
        setTimeout(() => {
            this.hide();
            // Reset text (optional, next render handles it)
        }, 500);
    }
}
