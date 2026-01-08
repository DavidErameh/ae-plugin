document.addEventListener('DOMContentLoaded', async () => {
    const csInterface = new CSInterface();
    const presetManager = new PresetManager();
    // Initialize Data
    await presetManager.loadPresets();

    // Style Editor Init
    const styleEditor = new StyleEditor('styleEditorContainer', presetManager);

    // Quick Switcher Init
    const quickSwitcher = new QuickSwitcher('quickSwitcherContainer', presetManager);

    // Refresh Grid on Save
    window.addEventListener('preset-saved', () => renderGrid(searchInput ? searchInput.value : ''));

    // Handle Quick Apply
    window.addEventListener('quick-apply-preset', (e) => {
        const preset = e.detail;
        // TODO: Call ExtendScript for batch application
        // csInterface.evalScript(`applyPresetToSelectedLayers('${JSON.stringify(preset)}')`);
        // For now, reuse regular generation or specific function?
        // Let's implement specific batch function in main.jsx
        // We need indices. The QuickSwitcher logic suggests getting indices first.
        // Actually, let's just pass the preset to a new JSX function that handles "apply to selected"
        const cssStyle = JSON.stringify(preset.cssStyle); 
        csInterface.evalScript(`applyStyleToSelectedLayers(${JSON.stringify(cssStyle)})`, (res) => {
           console.log("Quick apply result:", res); 
        });
    });

    // Polling for Selection (Every 1s)
    setInterval(() => {
        csInterface.evalScript('getSelectedLayerCount()', (count) => {
            const c = parseInt(count);
            if (!isNaN(c) && c > 0) {
                quickSwitcher.show(c);
            } else {
                quickSwitcher.hide();
            }
        });
    }, 1000);

    // Elements
    const layerSelect = document.getElementById('layerSelect');
    const btnGenerate = document.getElementById('btnGenerate');
    const statusText = document.getElementById('statusText');
    const presetGrid = document.getElementById('presetGrid');
    const tabs = document.querySelectorAll('.tab-item');
    const searchInput = document.getElementById('presetSearch');

    // State
    let currentCategory = 'trending';
    let selectedPresetId = null;

    // --- 1. Grid Rendering Logic ---
    function renderGrid(filterText = '') {
        presetGrid.innerHTML = '';
        const presets = presetManager.getPresetsByCategory(currentCategory);
        let hasVisible = false;

        presets.forEach(preset => {
            if (filterText && !preset.name.toLowerCase().includes(filterText.toLowerCase())) {
                return;
            }

            // Use the global function from PresetCard.js
            const card = createPresetCard(preset);
            
            // Selection State
            if (preset.id === selectedPresetId) {
                card.classList.add('selected');
            }

            card.addEventListener('click', () => {
                // Deselect others
                // Note: Header/Search interactions might re-render, but for click action:
                document.querySelectorAll('.preset-card').forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                selectedPresetId = preset.id;
                console.log('Selected:', preset.name);
            });

            // Context Menu: Delete & Export
            card.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                // Simple native conform is limited. 
                // For logic: we check if it is "my-presets" (delete allowed) or any for export.
                // But for V1, let's keep it simple:
                // If My Presets: Delete or Export?
                // If Trending: Export only?
                
                // Let's implement a poor man's context menu logic:
                // We'll just ask prompt? No, that's ugly.
                // If My Presets -> Confirm Delete.
                // Shift + Click -> Export?
                // Or just add "Export" to all via a separate button?
                // Let's try: If Right Click on My Presets -> 1. Delete, 2. Export?
                // Native context menu is hard to customize in browser without overlay.
                // COMPROMISE: Right click ALWAYS exports, UNLESS Ctrl is held => Delete?
                // OR: Confirm dialog has buttons? No.
                
                // Let's stick to Design Doc: "Right-click preset card -> Export"
                // And for Delete: "Right-click -> Delete" (implemented previously).
                
                // We need a custom context menu div.
                // For speed, let's use CONFIRM for Delete, and maybe Alt+Click for Export?
                // OR: 
                // If (my-presets) -> Confirm "Delete this preset?\n(Cancel to Export)"
                // No that's confusing.
                
                // Let's just prompt: "Enter 'd' to delete, 'e' to export, or cancel."
                // Crude but effective for MVP without building a UI Menu.
                // Better: Just Export on Right Click, add a small 'x' button on card for delete?
                // OR: Use the browser default context menu? No, we suppressed it.
                
                // FINAL DECISION MVP:
                // Right Click -> Export.
                // Alt + Right Click -> Delete (if My Presets).
                
                if (e.altKey && currentCategory === 'my-presets') {
                    if(confirm(`Delete preset "${preset.name}"?`)) {
                        presetManager.deleteUserPreset(preset.id);
                        renderGrid(searchInput ? searchInput.value : '');
                    }
                } else {
                    // Default Right Click = Export
                    if(confirm(`Export preset "${preset.name}"?`)) {
                        presetManager.exportPreset(preset.id);
                    }
                }
            });

            presetGrid.appendChild(card);
            hasVisible = true;
        });

        if (!hasVisible) {
            presetGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:20px; color:var(--text-tertiary);">No presets found</div>`;
        }
    }

    // --- 2. Event Listeners ---
    
    // Tabs
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentCategory = tab.dataset.tab;
            // Clear selection on category switch or keep it? 
            // Better to keep selection if it exists in the new list, or clear it.
            // For now, we clear visual selection if the item isn't in the new list.
            const exists = presetManager.getPresetsByCategory(currentCategory).find(p => p.id === selectedPresetId);
            if (!exists) selectedPresetId = null; 
            
            renderGrid(searchInput ? searchInput.value : '');
        });
    });

    // Search
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderGrid(e.target.value);
        });
    }

    // --- Import / Export ---
    const btnImport = document.getElementById('btnImportPreset');
    const fileInput = document.getElementById('fileInput');

    if (btnImport && fileInput) {
        btnImport.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                const result = presetManager.importPreset(event.target.result);
                if (result.success) {
                    alert("Imported successfully: " + result.preset.name);
                    // Switch to Imported tab
                    tabs.forEach(t => t.classList.remove('active'));
                    document.querySelector('[data-tab="imported"]').classList.add('active');
                    currentCategory = 'imported';
                    renderGrid();
                } else {
                    alert("Import Failed: " + result.error);
                }
            };
            reader.readAsText(file);
            fileInput.value = ''; // Reset
        });
    }

    // New Preset
    const btnNew = document.getElementById('btnNewPreset');
    if(btnNew) {
        btnNew.addEventListener('click', () => {
            styleEditor.open();
        });
    }

    // --- 3. Layer Management (Keep Native Dropdown logic) ---
    const refreshLayers = () => {
        csInterface.evalScript('getVideoLayers()', (result) => {
            if (!result || result === 'null') return;
            try {
                const layers = JSON.parse(result);
                const currentVal = layerSelect.value;
                
                // Clear existing (keep first placeholder)
                layerSelect.innerHTML = '<option value="" disabled selected>Select a Video Layer...</option>';
                
                layers.forEach(layer => {
                    const opt = document.createElement('option');
                    opt.value = layer.index; 
                    opt.textContent = `${layer.index}. ${layer.name}`;
                    layerSelect.appendChild(opt);
                });

                if (currentVal && layers.find(l => l.index == currentVal)) {
                    layerSelect.value = currentVal;
                } else if (layers.length > 0) {
                     layerSelect.value = layers[0].index;
                }
                updateGenerateButton();
            } catch (e) { console.error(e); }
        });
    };

    // Refresh on load and on focus
    refreshLayers();
    layerSelect.addEventListener('focus', refreshLayers);
    layerSelect.addEventListener('change', updateGenerateButton);

    function updateGenerateButton() {
        if (layerSelect.value) {
            btnGenerate.disabled = false;
            statusText.textContent = "Ready to generate";
        } else {
            btnGenerate.disabled = true;
            statusText.textContent = "Please select a video layer";
        }
    }

    // --- 4. Generate & Transcribe ---
    btnGenerate.addEventListener('click', async () => {
        if (!layerSelect.value) return;
        if (!selectedPresetId) {
             alert("Please select a style.");
             return;
        }

        const layerIndex = layerSelect.value;
        // Search in all categories to find the full preset object
        let fullPreset = null;
        ['trending', 'my-presets', 'imported'].forEach(cat => {
            const found = presetManager.getPresetsByCategory(cat).find(p => p.id === selectedPresetId);
            if (found) fullPreset = found;
        });

        if (!fullPreset) { alert("Error: Selected preset data not found."); return; }

        btnGenerate.disabled = true;
        btnGenerate.textContent = "PROCESSING...";
        statusText.textContent = `Extracting audio...`;

        csInterface.evalScript(`getLayerSourcePathByIndex(${layerIndex})`, async (sourcePath) => {
            if (!sourcePath || sourcePath === 'null') {
                statusText.textContent = "Error: Invalid Source";
                btnGenerate.disabled = false;
                btnGenerate.textContent = "GENERATE CAPTIONS";
                return;
            }

            try {
                // B. Backend Transcription
                statusText.textContent = "Transcribing...";
                const response = await fetch('http://localhost:3000/transcribe', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ layerPath: sourcePath })
                });
                const transcriptData = await response.json();

                // C. Generate Layers
                statusText.textContent = "Generating...";
                const payload = JSON.stringify({
                    transcript: transcriptData,
                    preset: fullPreset
                }).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

                csInterface.evalScript(`generateLayersV2('${payload}')`, (res) => {
                    statusText.textContent = "Done! " + res;
                    btnGenerate.disabled = false;
                    btnGenerate.textContent = "GENERATE CAPTIONS";
                });

            } catch (err) {
                console.error(err);
                statusText.textContent = "Error: " + err.message;
                btnGenerate.disabled = false;
                btnGenerate.textContent = "GENERATE CAPTIONS";
            }
        });
    });

    // Initial Render
    renderGrid();
});
