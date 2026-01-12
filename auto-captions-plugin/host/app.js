document.addEventListener('DOMContentLoaded', async () => {
    let csInterface = null;
    let presetManager = null;
    try {
        if (typeof CSInterface !== 'undefined') {
            csInterface = new CSInterface();
        } else {
            console.error("CSInterface NOT FOUND!");
            const st = document.getElementById('statusText');
            if(st) st.textContent = "Error: CSInterface Missing";
        }
        
        presetManager = new PresetManager();
        // Initialize Data
        await presetManager.loadPresets();
    } catch(e) {
        console.error("Initialization Error:", e);
    }

    // Style Editor Init
    const styleEditor = new StyleEditor('styleEditorContainer', presetManager);

    // Quick Switcher Init
    const quickSwitcher = new QuickSwitcher('quickSwitcherContainer', presetManager);

    // --- Global Handlers (Attached to Window for Inline HTML Access) ---
    window.saveSettings = function() {
        const inputApiKey = document.getElementById('inputApiKey');
        const btnCloseSettings = document.getElementById('btnCloseSettings');
        const settingsModal = document.getElementById('settingsModal');

        if(inputApiKey) {
            try {
                const key = inputApiKey.value.trim();
                // CEP LocalStorage sometimes needs a slight delay or specific context, 
                // but usually this works.
                if(key) localStorage.setItem('groq_api_key', key);
                else localStorage.removeItem('groq_api_key');
                
                if(btnCloseSettings) {
                    btnCloseSettings.textContent = "Saved!";
                    setTimeout(() => { btnCloseSettings.textContent = "Save & Close"; }, 1000);
                }
            } catch(e) {
                alert("Error saving: " + e.message);
            }
        }
        if(settingsModal) settingsModal.style.display = 'none';
    };

    window.openSettings = function() {
        const settingsModal = document.getElementById('settingsModal');
        const inputApiKey = document.getElementById('inputApiKey');
        if(settingsModal) {
            settingsModal.style.display = 'flex';
            if(inputApiKey) inputApiKey.value = localStorage.getItem('groq_api_key') || '';
        }
    };

    window.closeSettingsModal = function(e) {
        const settingsModal = document.getElementById('settingsModal');
        if(e.target === settingsModal) settingsModal.style.display = 'none';
    };

    // --- Legacy Listeners (Can remove or keep as fallback) ---

    if (settingsModal) {
        settingsModal.addEventListener('click', (e) => {
             if(e.target === settingsModal) settingsModal.style.display = 'none';
        });
    }

    // Load API Key on Init
    if (inputApiKey) {
        inputApiKey.value = localStorage.getItem('groq_api_key') || '';
    }

    // Refresh Grid on Save & Show Toast
    window.addEventListener('preset-saved', (e) => {
        renderGrid(searchInput ? searchInput.value : '');
        const name = e.detail && e.detail.name ? e.detail.name : 'Preset';
        
        // Simple Toast Logic
        const statusText = document.getElementById('statusText');
        if (statusText) {
            const original = statusText.textContent;
            statusText.textContent = `Saved "${name}"!`;
            statusText.style.color = 'var(--success)';
            setTimeout(() => {
                statusText.textContent = 'Ready';
                statusText.style.color = 'var(--text-tertiary)';
            }, 2000);
        }
    });

    // Handle Quick Apply
    window.addEventListener('quick-apply-preset', (e) => {
        const preset = e.detail;
        const payload = JSON.stringify({ cssStyle: preset.cssStyle }); 
        csInterface.evalScript(`applyStyleToSelectedLayers('${payload}')`, (res) => {
           console.log("Quick apply result:", res); 
           if(res && res.includes("Applied")) {
               const st = document.getElementById('statusText');
               if(st) st.textContent = res;
               setTimeout(() => { if(st) st.textContent = 'Ready'; }, 2000);
           }
        });
    });

    // Handle Delete Preset (from Card)
    window.addEventListener('delete-preset', (e) => {
        const { id, name } = e.detail;
        // Confirm before delete
        if(confirm(`Are you sure you want to delete "${name}"?`)) {
            presetManager.deleteUserPreset(id);
            renderGrid(searchInput ? searchInput.value : '');
            // Optional: Show toast
            const st = document.getElementById('statusText');
            if(st) {
                st.textContent = `Deleted "${name}"`;
                setTimeout(() => { st.textContent = 'Ready'; }, 2000);
            }
        }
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
    let currentCategory = 'styles';
    let selectedPresetId = null;
    let selectedAnimationType = 'fade'; // Default animation
    let animationSpeed = 1.0;

    // Animation Definitions (Matches V2 Spec)
    const animations = [
        { id: 'fade', name: 'Fade In' },
        { id: 'scale-pop', name: 'Scale Pop' },
        { id: 'slide-up', name: 'Slide Up' },
        { id: 'blur-erase', name: 'Blur Erase' },
        { id: 'typewriter', name: 'Typewriter' },
        { id: 'karaoke', name: 'Karaoke' },
        { id: 'glitch', name: 'Glitch' },
        { id: 'neon-flicker', name: 'Neon Flicker' }
    ];

    // --- 1. Grid Rendering Logic ---
    function renderGrid(filterText = '') {
        presetGrid.innerHTML = '';
        
        let presets = [];
        if (currentCategory === 'styles') {
            // Merge defaults (trending) and user presets
            const defaults = presetManager.getPresetsByCategory('trending');
            const user = presetManager.getPresetsByCategory('my-presets');
            presets = [...defaults, ...user];
        } else {
            presets = presetManager.getPresetsByCategory(currentCategory);
        }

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

            // Toggle visibility of preset grid vs animation UI
            const animationUI = document.getElementById('animationUI');
            if (currentCategory === 'animations') {
                presetGrid.style.display = 'none';
                if (animationUI) animationUI.style.display = 'block';
                renderAnimationGrid();
            } else {
                presetGrid.style.display = 'grid';
                if (animationUI) animationUI.style.display = 'none';
                const exists = presetManager.getPresetsByCategory(currentCategory).find(p => p.id === selectedPresetId);
                if (!exists) selectedPresetId = null;
                renderGrid(searchInput ? searchInput.value : '');
            }
        });
    });

    // --- Animation Grid Rendering ---
    function renderAnimationGrid() {
        const animGrid = document.getElementById('animationGrid');
        if (!animGrid) return;
        animGrid.innerHTML = '';

        animations.forEach(anim => {
            const card = createAnimationCard(anim, anim.id === selectedAnimationType, () => {
                selectedAnimationType = anim.id;
                renderAnimationGrid(); // Re-render to show selection
            });
            animGrid.appendChild(card);
        });
    }

    // Speed Slider
    const speedSlider = document.getElementById('speedSlider');
    const speedLabel = document.querySelector('.speed-label');
    if (speedSlider) {
        speedSlider.addEventListener('input', (e) => {
            animationSpeed = parseFloat(e.target.value);
            if (speedLabel) speedLabel.textContent = `Speed: ${animationSpeed.toFixed(1)}x`;
        });
    }

    // --- Timing Scrubber ---
    let animInDuration = 0.3;
    let animOutDuration = 0.3;
    const timingValue = document.getElementById('timingValue');
    const scrubberTrack = document.querySelector('.scrubber-track');
    const startHandle = document.querySelector('.scrubber-handle.start');
    const endHandle = document.querySelector('.scrubber-handle.end');
    const scrubberFill = document.querySelector('.scrubber-fill');

    function updateTimingDisplay() {
        if (timingValue) {
            timingValue.textContent = `${animInDuration.toFixed(1)}s In / ${animOutDuration.toFixed(1)}s Out`;
        }
        // Update fill bar position
        if (scrubberFill && startHandle && endHandle) {
            const startPct = parseFloat(startHandle.style.left) || 20;
            const endPct = parseFloat(endHandle.style.left) || 80;
            scrubberFill.style.left = startPct + '%';
            scrubberFill.style.width = (endPct - startPct) + '%';
        }
    }

    function makeDraggable(handle, isStart) {
        if (!handle || !scrubberTrack) return;
        let isDragging = false;

        handle.addEventListener('mousedown', (e) => {
            isDragging = true;
            e.preventDefault();
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const rect = scrubberTrack.getBoundingClientRect();
            let pct = ((e.clientX - rect.left) / rect.width) * 100;
            pct = Math.max(0, Math.min(100, pct));
            
            if (isStart) {
                pct = Math.min(pct, parseFloat(endHandle.style.left || 80) - 5);
                handle.style.left = pct + '%';
                animInDuration = (pct / 100) * 1.0; // Max 1.0s
            } else {
                pct = Math.max(pct, parseFloat(startHandle.style.left || 20) + 5);
                handle.style.left = pct + '%';
                animOutDuration = ((100 - pct) / 100) * 1.0;
            }
            updateTimingDisplay();
        });

        document.addEventListener('mouseup', () => { isDragging = false; });
    }

    if (startHandle) makeDraggable(startHandle, true);
    if (endHandle) makeDraggable(endHandle, false);

    // Search
    if(searchInput) {
        searchInput.addEventListener('input', (e) => {
            renderGrid(e.target.value);
        });
    }

    // --- Import / Export ---
    const btnImport = document.getElementById('btnImportPreset');
    const fileInput = document.getElementById('fileInput');

    // Import Modal Elements
    const importModal = document.getElementById('importModal');
    const btnConfirmImport = document.getElementById('btnConfirmImport');
    const btnCancelImport = document.getElementById('btnCancelImport');
    const importPreview = new PreviewCanvas('importPreviewCanvas');
    let pendingImportData = null;

    if (btnImport && fileInput) {
        btnImport.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    const validation = presetManager.validatePreset(data);
                    
                    if (!validation.valid) {
                        alert("Invalid Preset: " + validation.error);
                        return;
                    }

                    // Populate Modal
                    pendingImportData = data;
                    document.getElementById('metaName').textContent = data.metadata.name;
                    document.getElementById('metaAuthor').textContent = data.metadata.author || 'Unknown';
                    document.getElementById('metaDate').textContent = new Date(data.metadata.createdAt).toLocaleDateString() || '-';
                    document.getElementById('metaDesc').textContent = data.metadata.description || 'No description available.';
                    
                    // Show Modal (CSS Class Toggle)
                    importModal.classList.add('visible');
                    
                    // Render Preview
                    requestAnimationFrame(() => {
                        importPreview.render("Abc", data.preset.cssStyle); 
                    });

                } catch (err) {
                    alert("Error parsing file: " + err.message);
                }
            };
            reader.readAsText(file);
            fileInput.value = ''; // Reset to allow re-selection
        });
        
        // Modal Actions
        btnConfirmImport.addEventListener('click', () => {
            if(!pendingImportData) return;
            
            const result = presetManager.importPreset(JSON.stringify(pendingImportData));
            
            if (result.success) {
                // Determine category to switch to
                tabs.forEach(t => t.classList.remove('active'));
                const impTab = document.querySelector('[data-tab="imported"]');
                if(impTab) impTab.classList.add('active');
                
                currentCategory = 'imported';
                renderGrid();
                
                // Hide Modal
                importModal.classList.remove('visible');
                pendingImportData = null;
                
                // Toast
                const st = document.getElementById('statusText');
                if(st) {
                    st.textContent = `Imported "${result.preset.name}"`;
                    setTimeout(() => st.textContent = "Ready", 2000);
                }
            } else {
                alert("Import Failed: " + result.error);
            }
        });

        const closeImport = () => {
             importModal.classList.remove('visible');
             pendingImportData = null;
        };

        btnCancelImport.addEventListener('click', closeImport);
        
        // Also X button
        const btnClose = document.getElementById('btnCloseImportModal');
        if(btnClose) btnClose.addEventListener('click', closeImport);

        // Close on background click (overlay)
        importModal.addEventListener('click', (e) => {
            if(e.target === importModal) closeImport();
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
            
            // Check for explicit error string from backend
            if (result.startsWith("Error:")) {
                console.error("Backend Error:", result);
                layerSelect.innerHTML = `<option value="" disabled selected>${result}</option>`;
                statusText.textContent = result;
                statusText.style.color = 'var(--error)';
                return;
            }

            try {
                const layers = JSON.parse(result);
                const currentVal = layerSelect.value;
                
                // Clear existing (keep first placeholder)
                layerSelect.innerHTML = '<option value="" disabled selected>Select a Video Layer...</option>';
                
                if (layers.length === 0) {
                     const opt = document.createElement('option');
                     opt.disabled = true;
                     opt.textContent = "No video layers found";
                     layerSelect.appendChild(opt);
                } else {
                    layers.forEach(layer => {
                        const opt = document.createElement('option');
                        opt.value = layer.index; 
                        opt.textContent = `${layer.index}. ${layer.name}`;
                        layerSelect.appendChild(opt);
                    });
                }

                if (currentVal && layers.find(l => l.index == currentVal)) {
                    layerSelect.value = currentVal;
                } else if (layers.length > 0) {
                     layerSelect.value = layers[0].index;
                }
                updateGenerateButton();
            } catch (e) { 
                console.error("Parse Error:", e, result);
                statusText.textContent = "Error parsing layer data";
            }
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
                // Check API Key
                const apiKey = localStorage.getItem('groq_api_key');
                if (!apiKey) {
                     statusText.textContent = "Error: API Key missing. Check Settings.";
                     alert("Please set your Groq API Key in Settings.");
                     btnGenerate.disabled = false;
                     btnGenerate.textContent = "GENERATE CAPTIONS";
                     return;
                }

                // B. Backend Transcription
                statusText.textContent = "Transcribing...";
                const response = await fetch('http://localhost:3000/transcribe', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ layerPath: sourcePath, apiKey: apiKey })
                });
                
                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error("Server Error: " + errorText);
                }

                const transcriptData = await response.json();

                // C. Generate Layers
                statusText.textContent = "Generating...";
                const payload = JSON.stringify({
                    transcript: transcriptData,
                    preset: fullPreset,
                    animation: {
                        type: selectedAnimationType,
                        speed: animationSpeed
                    }
                }).replace(/\\\\/g, '\\\\\\\\').replace(/'/g, "\\\\'");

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
