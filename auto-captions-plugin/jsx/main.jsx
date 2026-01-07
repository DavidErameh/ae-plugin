if (typeof(JSON) !== 'object') {
    JSON = {};
}

(function() {
    'use strict';
    
    // Polyfill JSON.parse/stringify if needed (AE usually has it, but good safety)
    // Simplified for brevity, relying on AE's native JSON object usually present in newer versions or Polyfill it.
    // For 2024+, JSON is available.

    // 1. Get Selected Layer Name/Index
    function getSelectedLayer() {
        var comp = app.project.activeItem;
        if (!comp || !(comp instanceof CompItem)) return null;
        
        var layer = comp.selectedLayers[0];
        if (!layer) return null;
        
        return JSON.stringify({
            index: layer.index,
            name: layer.name
        });
    }

    // 2. Get Source Path
    function getLayerSourcePath() {
        var comp = app.project.activeItem;
        if (!comp) return null;
        var layer = comp.selectedLayers[0];
        if (!layer || !layer.source) return null;
        
        // FileSource.file is a File object, .fsName gives platform specific path
        return layer.source.file.fsName; 
    }

    // 3. Generate Layers
    function generateLayers(transcriptJSON) {
        try {
            var comp = app.project.activeItem;
            if (!comp) return "No active sequence";

            app.beginUndoGroup("Auto Captions");

            var data = JSON.parse(transcriptJSON);
            var words = data.words;
            
            // Generate Layers
            for (var i = 0; i < words.length; i++) {
                var wordData = words[i];
                var textLayer = comp.layers.addText(wordData.word);
                
                // Set Timing
                textLayer.inPoint = wordData.start;
                textLayer.outPoint = wordData.end;
                
                // Optional: Position logic could go here
                // For V1 foundation, we just dump them in center
            }

            app.endUndoGroup();
            return "Generated " + words.length + " layers";
        } catch(e) {
            return "Error: " + e.toString();
        }
    }

    // Export to global scope for CSInterface to see
    $.global.getSelectedLayer = getSelectedLayer;
    $.global.getLayerSourcePath = getLayerSourcePath;
    $.global.generateLayers = generateLayers;

})();
