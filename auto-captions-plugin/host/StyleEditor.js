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
            }
        };

        // Update Labels (Optional refinement)
        document.getElementById('valFontSize').textContent = style.fontSize;
        document.getElementById('valStrokeWidth').textContent = style.stroke.width + "px";
        document.getElementById('valShadowBlur').textContent = style.shadow.blur;

        // Render
        const text = document.getElementById('previewTextInput').value;
        this.previewCanvas.render(text, style);
        
        this.currentStyle = style;
    }

    open(existingPreset = null) {
        this.container.style.display = 'block';
        this.isVisible = true;

        if (existingPreset) {
            // Load values into inputs (Implementation omitted for brevity, defaulting to init)
            // TODO: Populate inputs from existingPreset
        }

        // Trigger initial render
        this.handleInput();
    }

    hide() {
        this.container.style.display = 'none';
        this.isVisible = false;
    }

    save() {
        const name = document.getElementById('inputPresetName').value;
        if (!name) return alert("Please enter a preset name");

        const newPreset = {
            name: name,
            cssStyle: this.currentStyle,
            // In a real app we might render a thumbnail image here too
        };

        this.presetManager.saveUserPreset(newPreset);
        alert("Preset Saved!");
        this.hide();
        
        // Trigger refresh in main app (naive approach: reload or custom event)
        window.dispatchEvent(new CustomEvent('preset-saved'));
    }
}
