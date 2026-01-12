(function() {
    'use strict';

    // JSON is native in After Effects CC 2015+ (v13.5+)
    // No polyfill needed for modern versions

    // 1. Get All Video Layers (For Dropdown)
    function getVideoLayers() {
        try {
            var comp = app.project.activeItem;
            
            // Debug: Check Project Active Item
            if (!comp) return "Error: No active item. Click your timeline.";
            
            // Debug: Check if Component
            if (!(comp instanceof CompItem)) {
                return "Error: Active item is not a Composition (Type: " + (comp.typeName || typeof comp) + ")";
            }
            
            if (comp.numLayers === 0) return "Error: Composition is empty";

            var layers = [];
            var debugLog = []; // Collect debug info if 0 found
            
            for (var i = 1; i <= comp.numLayers; i++) {
                var layer = comp.layer(i);
                
                // Relaxed Check: Just needs to be AVLayer with source
                // layer.hasVideo is true for solids/text/shapes too, so we check for 'source'
                // which usually implies footage/comp/image.
                // Solids have source too (all AVLayers do).
                // Let's rely on 'source' usually being a FileSource or CompSource.
                
                // Debugging what we see
                // debugLog.push(i + ":" + layer.name + "(v:" + layer.hasVideo + ", s:" + (layer.source ? 'yes' : 'no') + ")");

                if (layer.hasVideo && layer.source) {
                    layers.push({
                        index: layer.index,
                        name: layer.name
                    });
                }
            }

            if (layers.length === 0) {
                 return "Error: 0 Video Layers found (Checked " + comp.numLayers + " layers). Ensure layer is visible/enabled.";
            }

            return JSON.stringify(layers);
        } catch(e) {
            return "Error: " + e.toString() + " (Line " + (e.line || '?') + ")";
        }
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

                // Font Logic
                if (style.fontFamily) {
                    // Try to guess PostScript name or use provided one
                    // Simple heuristic: take first word, remove spaces
                    var fontName = style.fontFamily.split(',')[0].replace(/['"]/g, '').trim();
                    try {
                        textDoc.font = fontName;
                    } catch(e) {
                         // Fallback or ignore if font not found
                    }
                }

                prop.setValue(textDoc);
                
                // Shadow Effect
                if (style.shadow && style.shadow.enabled) {
                    var effectsGroup = textLayer.property("Effects");
                    var dropShadow = effectsGroup.addProperty("ADBE Drop Shadow");
                    if (dropShadow) {
                        // 1: Color
                        if (style.shadow.color) {
                            // Extract opacity from rgba if present, simplistic hex fallback
                            var rgb = hexToRgb(style.shadow.color); // Naive, doesn't handle rgba alpha
                            dropShadow.property(1).setValue(rgb); 
                        }
                        // 2: Opacity (Default or from preset)
                        dropShadow.property(2).setValue(style.shadow.opacity || 75); 
                        // 3: Direction
                        dropShadow.property(3).setValue(135);
                        // 4: Distance
                        dropShadow.property(4).setValue(style.shadow.distance || 5);
                        // 5: Softness (Blur)
                        dropShadow.property(5).setValue(style.shadow.blur || 0);
                    }
                }

                // Glow Effect (ADBE Glo2) - V2 Feature
                if (style.glow && style.glow.enabled) {
                    var glowEffects = textLayer.property("Effects");
                    var glow = glowEffects.addProperty("ADBE Glo2");
                    if (glow) {
                        // Glow Threshold (lower = more glow)
                        try { glow.property("ADBE Glo2-0001").setValue(60); } catch(e) {}
                        // Glow Radius
                        try { glow.property("ADBE Glo2-0002").setValue(style.glow.radius || 20); } catch(e) {}
                        // Glow Intensity (scale from 0-100 to 0-4)
                        var intensity = (style.glow.intensity || 50) / 25;
                        try { glow.property("ADBE Glo2-0003").setValue(intensity); } catch(e) {}
                        // Color A (primary glow color)
                        if (style.glow.color) {
                            var glowColor = hexToRgb(style.glow.color);
                            try { glow.property("ADBE Glo2-0004").setValue(glowColor); } catch(e) {}
                            try { glow.property("ADBE Glo2-0005").setValue(glowColor); } catch(e) {}
                        }
                    }
                }

                // --- Animation Integration ---
                if (payload.animation && payload.animation.type) {
                    var animDuration = 0.5; // Default fallback
                    
                    // Logic: Use per-word duration for Karaoke or explicit per-word flag
                    // Or if specific duration not set in preset, default to 0.5?
                    // PresetManager karaoke has duration: "per-word"
                    if (payload.animation.type === 'karaoke' || payload.animation.duration === 'per-word') {
                         animDuration = wordData.end - wordData.start;
                         // Safety clamp
                         if (animDuration < 0.1) animDuration = 0.1;
                    } else if (typeof payload.animation.duration === 'number') {
                         animDuration = payload.animation.duration;
                    }

                    applyAnimation(
                        textLayer, 
                        payload.animation.type, 
                        animDuration,
                        payload.animation.speed || 1.0,
                        style // Pass style as options (contains activeColor, etc)
                    );
                }
            }

            app.endUndoGroup();
            return "Generated " + words.length + " layers";
        } catch(e) {
            return "Error: " + e.toString();
        }
    }

    // 4. Get Selected Layer Count
    function getSelectedLayerCount() {
        var comp = app.project.activeItem;
        if (!comp) return 0;
        return comp.selectedLayers.length;
    }

    // 5. Apply Style to Selected Layers
    function applyStyleToSelectedLayers(presetJSON) {
        try {
            var comp = app.project.activeItem;
            if (!comp) return "No active sequence";
            
            var sel = comp.selectedLayers;
            if (sel.length === 0) return "No layers selected";

            app.beginUndoGroup("Apply Caption Style");

            var preset = JSON.parse(presetJSON);
            var style = preset.cssStyle || {};

            for (var i = 0; i < sel.length; i++) {
                var layer = sel[i];
                if (!(layer instanceof TextLayer)) continue;

                var prop = layer.property("Source Text");
                var textDoc = prop.value;

                // Apply Font
                if (style.fontFamily) {
                    var fontName = style.fontFamily.split(',')[0].replace(/['"]/g, '').trim();
                    try { textDoc.font = fontName; } catch(e) {}
                }

                // Apply Fill
                if (style.color) textDoc.fillColor = hexToRgb(style.color);
                if (style.fontSize) textDoc.fontSize = parseInt(style.fontSize);

                // Apply Stroke
                if (style.stroke && style.stroke.enabled) {
                    textDoc.applyStroke = true;
                    textDoc.strokeColor = hexToRgb(style.stroke.color);
                    textDoc.strokeWidth = parseInt(style.stroke.width) || 2;
                    textDoc.applyFill = true;
                } else {
                    textDoc.applyStroke = false;
                }
                
                prop.setValue(textDoc);

                // Apply Shadow (Remove existing first to avoid dupes?)
                // Simple approach: Add if missing, or update if exists. 
                // For V2, let's just add new for now or clear.
                // layer.property("Effects").property("ADBE Drop Shadow").remove(); // Risky if not exists
                
                if (style.shadow && style.shadow.enabled) {
                    var effects = layer.property("Effects");
                    var shadow = effects.property("ADBE Drop Shadow");
                    if (!shadow) shadow = effects.addProperty("ADBE Drop Shadow");
                    
                    if (shadow) {
                         if (style.shadow.color) shadow.property(1).setValue(hexToRgb(style.shadow.color));
                         shadow.property(5).setValue(style.shadow.blur || 0);
                    }
                }
            }

            app.endUndoGroup();
            return "Applied style to " + sel.length + " layers";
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

    // =========================================
    // INLINED ANIMATION ENGINE (Fixes $.evalFile issue)
    // =========================================

    /**
     * Add a keyframe with optional easing
     */
    function addKey(prop, time, value, easeInType, easeOutType) {
        var kIndex = prop.addKey(time);
        prop.setValueAtKey(kIndex, value);
        
        if (easeInType || easeOutType) {
             var easeIn = new KeyframeEase(0, 33);
             var easeOut = new KeyframeEase(0, 33);
             if (easeInType === 'smooth') easeIn = new KeyframeEase(0, 75);
             if (easeOutType === 'smooth') easeOut = new KeyframeEase(0, 75);
             prop.setTemporalEaseAtKey(kIndex, [easeIn], [easeOut]);
        }
        return kIndex;
    }

    function applyAnimation(layer, type, duration, speed, options) {
        if (!layer || !type) return;
        
        var d = (duration || 0.4) / (speed || 1.0);
        var maxD = (layer.outPoint - layer.inPoint) / 2;
        if (d > maxD) d = maxD;
        
        switch (type.toLowerCase()) {
            case 'fade':
            case 'fade-in':
            case 'fade in':
                applyFadeIn(layer, d);
                break;
            case 'scale':
            case 'scale-pop':
            case 'scale pop':
                applyScalePop(layer, d);
                break;
            case 'slide':
            case 'slide-up':
            case 'slide up':
                applySlideUp(layer, d);
                break;
            case 'blur':
            case 'blur-erase':
            case 'blur erase':
                applyBlurErase(layer, d);
                break;
            case 'typewriter':
                applyTypewriter(layer, options);
                break;
            case 'glitch':
                applyGlitch(layer, 0.2);
                break;
            case 'neon':
            case 'neon-flicker':
                applyNeonFlicker(layer, 0.3, options ? options.color : '#00D4FF');
                break;
            case 'karaoke':
                applyKaraoke(layer, d, options);
                break;
            default:
                applyFadeIn(layer, d);
        }
    }

    function applyFadeIn(layer, duration) {
        var op = layer.property("Transform").property("Opacity");
        var t0 = layer.inPoint;
        var t1 = t0 + duration;
        var tEnd = layer.outPoint;
        
        op.setValueAtTime(t0, 0);
        addKey(op, t1, 100, 'smooth', 'smooth');
        addKey(op, tEnd - duration, 100, 'smooth', 'smooth');
        op.setValueAtTime(tEnd, 0);
    }

    function applySlideUp(layer, duration) {
        var pos = layer.property("Transform").property("Position");
        var t0 = layer.inPoint;
        var tEnd = layer.outPoint;
        
        var finalVal = pos.valueAtTime(t0 + duration + 0.1, false);
        var startVal = [finalVal[0], finalVal[1] + 50, finalVal[2]];
        
        pos.setValueAtTime(t0, startVal);
        addKey(pos, t0 + duration, finalVal, 'smooth', 'smooth');
        addKey(pos, tEnd - duration, finalVal, 'smooth', 'smooth');
        pos.setValueAtTime(tEnd, startVal);
        applyFadeIn(layer, duration);
    }

    function applyScalePop(layer, duration) {
        var scale = layer.property("Transform").property("Scale");
        var op = layer.property("Transform").property("Opacity");
        var t0 = layer.inPoint;
        var tEnd = layer.outPoint;
        
        scale.setValueAtTime(t0, [80, 80, 100]);
        op.setValueAtTime(t0, 0);
        
        var tMid = t0 + (duration * 0.6);
        addKey(scale, tMid, [105, 105, 100], 'smooth', 'smooth');
        op.setValueAtTime(t0 + (duration * 0.3), 100);
        
        var tFinal = t0 + duration;
        addKey(scale, tFinal, [100, 100, 100], 'smooth', 'smooth');
        addKey(scale, tEnd - duration, [100, 100, 100], 'smooth', 'smooth');
        scale.setValueAtTime(tEnd, [0, 0, 0]);
        op.setValueAtTime(tEnd, 0);
    }

    function applyBlurErase(layer, duration) {
        var effects = layer.property("Effects");
        var blur = effects.addProperty("ADBE Gaussian Blur 2");
        if (!blur) return;
        
        var blurriness = blur.property("Blurriness");
        if (!blurriness) blurriness = blur.property(1);
        
        var t0 = layer.inPoint;
        var tEnd = layer.outPoint;
        
        blurriness.setValueAtTime(t0, 20);
        addKey(blurriness, t0 + (duration * 0.6), 5);
        addKey(blurriness, t0 + duration, 0);
        
        var op = layer.property("Transform").property("Opacity");
        op.setValueAtTime(t0, 0);
        op.setValueAtTime(t0 + (duration * 0.6), 80);
        op.setValueAtTime(t0 + duration, 100);
        
        addKey(blurriness, tEnd - duration, 0);
        blurriness.setValueAtTime(tEnd, 20);
        op.setValueAtTime(tEnd, 0);
    }

    function applyTypewriter(layer, options) {
        var textProp = layer.property("Text");
        var anim = textProp.property("Animators").addProperty("ADBE Text Animator");
        var op = anim.property("Properties").addProperty("ADBE Text Opacity");
        op.setValue(0);
        
        var sel = anim.property("Selectors").addProperty("ADBE Text Selector");
        var start = sel.property("Start");
        start.setValueAtTime(layer.inPoint, 0);
        start.setValueAtTime(layer.outPoint, 100);
    }

    function applyGlitch(layer, duration) {
        var t0 = layer.inPoint;
        var frameDur = duration / 8;
        var pos = layer.property("Transform").property("Position");
        var basePos = pos.valueAtTime(t0, false);
        
        var offsets = [[0,0], [5,-2], [-3,1], [8,0], [-5,2], [2,-1], [-1,0], [0,0]];
        
        for (var i=0; i<offsets.length; i++) {
             var t = t0 + (i * frameDur);
             var off = offsets[i];
             pos.setValueAtTime(t, [basePos[0]+off[0], basePos[1]+off[1], basePos[2]]);
        }
    }

    function applyNeonFlicker(layer, duration, colorHex) {
        var t0 = layer.inPoint;
        var glow = layer.property("Effects").addProperty("ADBE Glo2");
        if(glow) {
            try { glow.property("Glow Intensity").setValue(2); } catch(e) {}
        }
        
        var op = layer.property("Transform").property("Opacity");
        var pat = [100, 30, 80, 100];
        var step = duration / 4;
        for(var i=0; i<pat.length; i++) {
            op.setValueAtTime(t0 + (i*step), pat[i]);
        }
    }

    function applyKaraoke(layer, duration, options) {
        var t0 = layer.inPoint;
        var tEnd = layer.outPoint;
        
        if (options && options.activeColor) {
             var anim = layer.property("Text").property("Animators").addProperty("ADBE Text Animator");
             var fill = anim.property("Properties").addProperty("ADBE Text Fill Color");
             fill.setValue(hexToRgb(options.activeColor));
        }

        var scale = layer.property("Transform").property("Scale");
        scale.setValueAtTime(t0, [100,100,100]);
        addKey(scale, t0 + (duration/2), [110,110,100], 'smooth', 'smooth');
        addKey(scale, tEnd, [100,100,100], 'smooth', 'smooth');
    }

    // =========================================
    // END INLINED ANIMATION ENGINE
    // =========================================

    // Export
    $.global.getVideoLayers = getVideoLayers;
    $.global.getLayerSourcePathByIndex = getLayerSourcePathByIndex;
    $.global.generateLayersV2 = generateLayersV2;
    $.global.getSelectedLayerCount = getSelectedLayerCount;
    $.global.applyStyleToSelectedLayers = applyStyleToSelectedLayers;

})();
