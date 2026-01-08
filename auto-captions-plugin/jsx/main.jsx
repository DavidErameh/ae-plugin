if (typeof(JSON) !== 'object') {
    JSON = {};
}

(function() {
    'use strict';

    // 1. Get All Video Layers (For Dropdown)
    function getVideoLayers() {
        var comp = app.project.activeItem;
        if (!comp || !(comp instanceof CompItem)) return "[]";
        
        var layers = [];
        for (var i = 1; i <= comp.numLayers; i++) {
            var layer = comp.layer(i);
            // Check if it has video and source
            if (layer.hasVideo && layer.source) {
                layers.push({
                    index: layer.index,
                    name: layer.name
                });
            }
        }
        return JSON.stringify(layers);
    }

    // 2. Get Source Path by Index (New helper)
    function getLayerSourcePathByIndex(index) {
        var comp = app.project.activeItem;
        if (!comp) return null;
        var layer = comp.layer(index);
        if (!layer || !layer.source || !layer.source.file) return null;
        return layer.source.file.fsName;
    }

    // 3. Generate Layers V2 (Accepts styles)
    function generateLayersV2(payloadJSON) {
        try {
            var comp = app.project.activeItem;
            if (!comp) return "No active sequence";
            
            app.beginUndoGroup("Auto Captions");

            var payload = JSON.parse(payloadJSON);
            var words = payload.transcript.words;
            var style = payload.preset ? payload.preset.cssStyle : {};

            for (var i = 0; i < words.length; i++) {
                var wordData = words[i];
                var textLayer = comp.layers.addText(wordData.word);
                
                textLayer.inPoint = wordData.start;
                textLayer.outPoint = wordData.end;

                // Basic Style Application
                var prop = textLayer.property("Source Text");
                var textDoc = prop.value;
                
                if (style.fontSize) textDoc.fontSize = parseInt(style.fontSize);
                if (style.color) textDoc.fillColor = hexToRgb(style.color);
                
                if (style.stroke && style.stroke.enabled) {
                    textDoc.applyStroke = true;
                    textDoc.strokeColor = hexToRgb(style.stroke.color);
                    textDoc.strokeWidth = parseInt(style.stroke.width) || 2;
                    textDoc.applyFill = true;
                } else {
                    textDoc.applyStroke = false;
                }

                prop.setValue(textDoc);

                // --- Animation Integration ---
                if (payload.animation && payload.animation.type) {
                    applyAnimation(
                        textLayer, 
                        payload.animation.type, 
                        0.5, // Default duration if not specified
                        payload.animation.speed || 1.0
                    );
                }
            }

            app.endUndoGroup();
            return "Generated " + words.length + " layers";
        } catch(e) {
            return "Error: " + e.toString();
        }
    }

    // Helper: Hex to [0-1, 0-1, 0-1]
    function hexToRgb(hex) {
        if (!hex) return [1, 1, 1];
        hex = hex.replace('#', '');
        var r = parseInt(hex.substring(0, 2), 16) / 255;
        var g = parseInt(hex.substring(2, 4), 16) / 255;
        var b = parseInt(hex.substring(4, 6), 16) / 255;
        return [r, g, b];
    }

    // Include Animation Engine (concatenated for single-file context)
    // @include "animationEngine.jsx" 
    // Since we are in CEP context, best practice is to load it separately or concat.
    // We will assume animationEngine.jsx is loaded via manifest or evalFile, 
    // BUT for robustness let's just ensure the global function exists.
    // If we can't reliably load it, we'd paste the code here. 
    // For now, let's assume usage of $.evalFile if needed or that the user runs both.
    // Actually, CEP usually loads one JSX. Let's add an evalFile.
    
    var scriptPath = $.fileName.substring(0, $.fileName.lastIndexOf("/")) + "/animationEngine.jsx";
    $.evalFile(scriptPath);

    // Export
    $.global.getVideoLayers = getVideoLayers;
    $.global.getLayerSourcePathByIndex = getLayerSourcePathByIndex;
    $.global.generateLayersV2 = generateLayersV2;
    $.global.getSelectedLayerCount = getSelectedLayerCount;
    $.global.applyStyleToSelectedLayers = applyStyleToSelectedLayers;

})();
