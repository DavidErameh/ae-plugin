// Import CSInterface (loaded via script tag in index.html in production, but defined here for linting if needed)
// var csInterface = new CSInterface(); is standard

document.addEventListener('DOMContentLoaded', () => {
    const csInterface = new CSInterface();
    const btnSelect = document.getElementById('btnSelectLayer');
    const btnGenerate = document.getElementById('btnGenerate');
    const lblLayerName = document.getElementById('layerName');
    const lblStatus = document.getElementById('status');
    
    // Load CSInterface dependencies
    // Note: We need to ensure ExtendScript main.jsx is loaded.
    // The manifest loads jsx/main.jsx automatically.

    // 1. Select Layer
    btnSelect.addEventListener('click', () => {
        csInterface.evalScript('getSelectedLayer()', (result) => {
            if (result && result !== 'null' && result !== 'undefined') {
                const layer = JSON.parse(result);
                lblLayerName.textContent = `Selected: ${layer.name}`;
                btnGenerate.disabled = false;
                lblStatus.textContent = 'Ready to generate';
            } else {
                lblLayerName.textContent = 'No video layer selected';
                btnGenerate.disabled = true;
            }
        });
    });

    // 2. Generate Captions
    btnGenerate.addEventListener('click', async () => {
        btnGenerate.disabled = true;
        lblStatus.textContent = 'Extracting audio...'; // UI Feedback
        
        // Step A: Get File Path from ExtendScript
        csInterface.evalScript('getLayerSourcePath()', async (sourcePath) => {
            if (!sourcePath || sourcePath === 'null') {
                lblStatus.textContent = 'Error: Could not get source file path';
                btnGenerate.disabled = false;
                return;
            }

            try {
                // Step B: Call Backend
                lblStatus.textContent = 'Transcribing with AI...';
                const response = await fetch('http://localhost:3000/transcribe', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ layerPath: sourcePath })
                });

                if (!response.ok) throw new Error('Transcription failed');
                
                const transcriptData = await response.json();
                
                // Step C: Send to ExtendScript to Generate Layers
                lblStatus.textContent = 'Generating layers...';
                
                // Escape JSON for ExtendScript
                const jsonStr = JSON.stringify(transcriptData).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                
                csInterface.evalScript(`generateLayers('${jsonStr}')`, (result) => {
                    lblStatus.textContent = result; // "Layers created"
                    btnGenerate.disabled = false;
                });

            } catch (error) {
                console.error(error);
                lblStatus.textContent = `Error: ${error.message}`;
                btnGenerate.disabled = false;
            }
        });
    });
});
