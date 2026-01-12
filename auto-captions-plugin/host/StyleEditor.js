class StyleEditor {
    constructor(containerId, presetManager) {
        this.container = document.getElementById(containerId);
        this.presetManager = presetManager;
        this.currentStyle = null;
        this.previewCanvas = null;
        this.isVisible = false;
        
        // Debounce timer
        this.debounceTimer = null;

        this.init();
    }

    init() {
        if(!this.container) return;
        this.renderUI();
        this.previewCanvas = new PreviewCanvas('editorPreviewCanvas');
        this.attachListeners();
    }

    renderUI() {
        this.container.innerHTML = `
            <div class="editor-overlay">
                <div class="editor-panel">
                    <div class="editor-header">
                        <h2>Style Editor</h2>
                        <button id="closeEditorBtn" class="close-btn">×</button>
                    </div>
                    
                    <div class="editor-body">
                        <!-- Left: Preview -->
                        <div class="preview-section">
                            <canvas id="editorPreviewCanvas" width="400" height="300"></canvas>
                            <input type="text" id="previewTextInput" value="The quick brown fox" class="preview-input">
                        </div>

                        <!-- Right: Properties -->
                        <div class="properties-section">
                            
                            <!-- Font Group -->
                            <div class="prop-group">
                                <label>Font Family</label>
                                <select id="inputFontFamily">
                                    <option value="Arial">Arial</option>
                                    <option value="Helvetica">Helvetica</option>
                                    <option value="Verdana">Verdana</option>
                                    <option value="Times New Roman">Times New Roman</option>
                                    <option value="Impact">Impact</option>
                                </select>
                            </div>
                            
                            <div class="prop-group">
                                <label>Font Size (<span id="valFontSize">60px</span>)</label>
                                <input type="range" id="inputFontSize" min="20" max="200" value="60">
                            </div>

                            <div class="prop-group">
                                <label>Color</label>
                                <input type="color" id="inputColor" value="#ffffff">
                            </div>

                            <!-- Stroke Group -->
                            <div class="prop-group">
                                <div class="group-header">
                                    <label>Stroke</label>
                                    <input type="checkbox" id="checkStroke">
                                </div>
                                <div id="strokeControls" class="sub-controls">
                                    <label>Color</label>
                                    <input type="color" id="inputStrokeColor" value="#000000">
                                    <label>Width (<span id="valStrokeWidth">2px</span>)</label>
                                    <input type="range" id="inputStrokeWidth" min="0" max="20" value="2">
                                </div>
                            </div>

                            <!-- Shadow Group -->
                            <div class="prop-group">
                                <div class="group-header">
                                    <label>Shadow</label>
                                    <input type="checkbox" id="checkShadow">
                                </div>
                                <div id="shadowControls" class="sub-controls">
                                    <label>Color</label>
                                    <input type="color" id="inputShadowColor" value="#000000">
                                    <label>Blur (<span id="valShadowBlur">10</span>)</label>
                                    <input type="range" id="inputShadowBlur" min="0" max="50" value="10">
                                </div>
                            </div>

                            <!-- Glow Group -->
                            <div class="prop-group">
                                <div class="group-header">
                                    <label>Glow</label>
                                    <input type="checkbox" id="checkGlow">
                                </div>
                                <div id="glowControls" class="sub-controls">
                                    <label>Color</label>
                                    <input type="color" id="inputGlowColor" value="#00D4FF">
                                    <label>Intensity (<span id="valGlowIntensity">50</span>%)</label>
                                    <input type="range" id="inputGlowIntensity" min="0" max="100" value="50">
                                    <label>Radius (<span id="valGlowRadius">20</span>)</label>
                                    <input type="range" id="inputGlowRadius" min="5" max="50" value="20">
                                </div>
                            </div>

                        </div>
                    </div>

                    <div class="editor-footer">
                        <input type="text" id="inputPresetName" placeholder="Preset Name">
                        <button id="btnSavePreset" class="btn-primary">Save Preset</button>
                    </div>
                </div>
            </div>
        `;
    }

    attachListeners() {
        // Close
        document.getElementById('closeEditorBtn').addEventListener('click', () => this.hide());

        // Inputs
        const inputs = [
            'inputFontFamily', 'inputFontSize', 'inputColor',
            'checkStroke', 'inputStrokeColor', 'inputStrokeWidth',
            'checkShadow', 'inputShadowColor', 'inputShadowBlur',
            'checkGlow', 'inputGlowColor', 'inputGlowIntensity', 'inputGlowRadius',
            'previewTextInput'
        ];

        inputs.forEach(id => {
            const el = document.getElementById(id);
            if(!el) return;
            el.addEventListener('input', () => this.handleInput());
        });

        // Save
        document.getElementById('btnSavePreset').addEventListener('click', () => this.save());
    }

    handleInput() {
        // Collect Values
        const style = {
            fontFamily: document.getElementById('inputFontFamily').value,
            fontSize: document.getElementById('inputFontSize').value + "px",
            color: document.getElementById('inputColor').value,
            stroke: {
                enabled: document.getElementById('checkStroke').checked,
                color: document.getElementById('inputStrokeColor').value,
                width: document.getElementById('inputStrokeWidth').value
            },
            shadow: {
                enabled: document.getElementById('checkShadow').checked,
                color: document.getElementById('inputShadowColor').value,
                blur: document.getElementById('inputShadowBlur').value
            },
            glow: {
                enabled: document.getElementById('checkGlow').checked,
                color: document.getElementById('inputGlowColor').value,
                intensity: document.getElementById('inputGlowIntensity').value,
                radius: document.getElementById('inputGlowRadius').value
            }
        };

        // Update Labels (Optional refinement)
        document.getElementById('valFontSize').textContent = style.fontSize;
        document.getElementById('valStrokeWidth').textContent = style.stroke.width + "px";
        document.getElementById('valShadowBlur').textContent = style.shadow.blur;
        document.getElementById('valGlowIntensity').textContent = style.glow.intensity;
        document.getElementById('valGlowRadius').textContent = style.glow.radius;

        // Render
        const text = document.getElementById('previewTextInput').value;
        this.previewCanvas.render(text, style);
        
        this.currentStyle = style;
    }

    open(existingPreset = null) {
        // Reset state or load existing
        if (existingPreset) {
            // TODO: Load logic
        } else {
            // Default reset if needed
        }

        // Trigger Transition
        // We need to set display block first, then add class after a tick
        this.container.style.display = 'block';
        
        requestAnimationFrame(() => {
            const overlay = this.container.querySelector('.editor-overlay');
            if(overlay) overlay.classList.add('visible');
        });
        
        this.isVisible = true;
        this.handleInput(); // Initial render
    }

    hide() {
        const overlay = this.container.querySelector('.editor-overlay');
        if(overlay) overlay.classList.remove('visible');
        
        // Wait for transition to finish before hiding display
        setTimeout(() => {
            this.container.style.display = 'none';
        }, 300); // 0.3s matches --transition-slow
        
        this.isVisible = false;
    }

    save() {
        const name = document.getElementById('inputPresetName').value;
        if (!name) {
            // Simple shake animation or red border? For now alert is safer validation
            alert("Please enter a preset name"); 
            return;
        }

        const newPreset = {
            name: name,
            cssStyle: this.currentStyle,
            id: Date.now().toString() // Simple ID generation
        };

        this.presetManager.saveUserPreset(newPreset);
        
        // Toast Feedback handled by listener in app.js or we dispatch success
        window.dispatchEvent(new CustomEvent('preset-saved', { detail: { name: name } }));
        
        this.hide();
    }
}
