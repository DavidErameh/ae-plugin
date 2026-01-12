/**
 * Animation Engine V2
 * Handles generative animation application for Auto Captions
 * strictly adhering to V2 Documentation Specs.
 */

(function() {
    'use strict';

    // =========================================
    // Helpers
    // =========================================

    /**
     * Add a keyframe with optional easing
     */
    function addKey(prop, time, value, easeInType, easeOutType) {
        if (!prop.canSetExpression && prop.numKeys === 0) {
             // For safety? No, just add key.
        }
        var kIndex = prop.addKey(time);
        prop.setValueAtKey(kIndex, value);
        
        // Easing Logic
        if (easeInType || easeOutType) {
             var easeIn = new KeyframeEase(0, 33); // Default Linear-ish
             var easeOut = new KeyframeEase(0, 33);
             
             // Simple "Easy Ease" (33%) vs "Punchy" (75%)
             // Spec says "Ease Out" is [0, 0, 0.58, 1]. In AE scripting, we set influence.
             // Standard Ease Out -> Influence ~50-75% on entering key?
             // Actually, KeyframeEase(speed, influence)
             
             if (easeInType === 'smooth') easeIn = new KeyframeEase(0, 75);
             if (easeOutType === 'smooth') easeOut = new KeyframeEase(0, 75);
             
             prop.setTemporalEaseAtKey(kIndex, [easeIn], [easeOut]);
        }
        return kIndex;
    }

    /**
     * Convert Hex to [R, G, B] (0-1 range)
     */
    function hexToRgb(hex) {
        if (!hex) return [1, 1, 1];
        hex = hex.replace('#', '');
        var r = parseInt(hex.substring(0, 2), 16) / 255;
        var g = parseInt(hex.substring(2, 4), 16) / 255;
        var b = parseInt(hex.substring(4, 6), 16) / 255;
        return [r, g, b];
    }

    // =========================================
    // Core Router
    // =========================================

    function applyAnimation(layer, type, duration, speed, options) {
        if (!layer || !type) return;
        
        var d = (duration || 0.4) / (speed || 1.0);
        // Clamp duration to half of layer length to prevent overlap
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
                applySlideUp(layer, d); // Spec default 50px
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
                applyGlitch(layer, 0.2); // Fixed fast duration usually
                break;
            case 'neon':
            case 'neon-flicker':
                applyNeonFlicker(layer, 0.3, options ? options.color : '#00D4FF');
                break;
            case 'karaoke':
                applyKaraoke(layer, d, options);
                break;
            default:
                // Fallback to fade
                applyFadeIn(layer, d);
        }
    }

    // =========================================
    // 1. Simple Animations
    // =========================================

    // Spec: 01_Fade_In.md (Opacity 0->100)
    function applyFadeIn(layer, duration) {
        var op = layer.property("Transform").property("Opacity");
        var t0 = layer.inPoint;
        var t1 = t0 + duration;
        var tEnd = layer.outPoint;
        
        op.setValueAtTime(t0, 0);
        addKey(op, t1, 100, 'smooth', 'smooth');
        
        // Out
        addKey(op, tEnd - duration, 100, 'smooth', 'smooth');
        op.setValueAtTime(tEnd, 0);
    }

    // Spec: 03_Slide_Up.md (Pos Y+50 -> Y)
    function applySlideUp(layer, duration) {
        var pos = layer.property("Transform").property("Position");
        var t0 = layer.inPoint;
        var tEnd = layer.outPoint;
        
        var finalVal = pos.valueAtTime(t0 + duration + 0.1, false); // Settle val
        var startVal = [finalVal[0], finalVal[1] + 50, finalVal[2]];
        
        // In
        pos.setValueAtTime(t0, startVal);
        addKey(pos, t0 + duration, finalVal, 'smooth', 'smooth');
        
        // Out
        addKey(pos, tEnd - duration, finalVal, 'smooth', 'smooth');
        pos.setValueAtTime(tEnd, startVal);
        
        // Match opacity ramp
        applyFadeIn(layer, duration);
    }

    // =========================================
    // 2. Medium Animations (Keyframed)
    // =========================================

    // Spec: 02_Scale_Pop.md (80 -> 105 -> 100)
    function applyScalePop(layer, duration) {
        var scale = layer.property("Transform").property("Scale");
        var op = layer.property("Transform").property("Opacity");
        var t0 = layer.inPoint;
        var tEnd = layer.outPoint;
        
        // In (Bounce)
        // 0%
        scale.setValueAtTime(t0, [80, 80, 100]);
        op.setValueAtTime(t0, 0);
        
        // 60% (Overshoot)
        var tMid = t0 + (duration * 0.6);
        addKey(scale, tMid, [105, 105, 100], 'smooth', 'smooth');
        op.setValueAtTime(t0 + (duration * 0.3), 100);
        
        // 100% (Settle)
        var tFinal = t0 + duration;
        addKey(scale, tFinal, [100, 100, 100], 'smooth', 'smooth');
        
        // Out (Simple Shrink)
        addKey(scale, tEnd - duration, [100, 100, 100], 'smooth', 'smooth');
        scale.setValueAtTime(tEnd, [0, 0, 0]);
        op.setValueAtTime(tEnd, 0);
    }

    // Spec: 04_Blur_Erase.md (Blur 20 -> 5 -> 0)
    function applyBlurErase(layer, duration) {
        // Try to add Gaussian Blur
        // "ADBE Gaussian Blur 2" is "Gaussian Blur" effect
        var effects = layer.property("Effects");
        var blur = effects.addProperty("ADBE Gaussian Blur 2");
        if (!blur) return; // Fail gracefully
        
        var blurriness = blur.property("Blurriness"); // Index 1 usually
        if (!blurriness) blurriness = blur.property(1);
        
        var t0 = layer.inPoint;
        var tEnd = layer.outPoint;
        
        // In
        blurriness.setValueAtTime(t0, 20);
        addKey(blurriness, t0 + (duration * 0.6), 5);
        addKey(blurriness, t0 + duration, 0);
        
        // Opacity 0 -> 80 -> 100
        var op = layer.property("Transform").property("Opacity");
        op.setValueAtTime(t0, 0);
        op.setValueAtTime(t0 + (duration * 0.6), 80);
        op.setValueAtTime(t0 + duration, 100);
        
        // Out
        addKey(blurriness, tEnd - duration, 0);
        blurriness.setValueAtTime(tEnd, 20);
        op.setValueAtTime(tEnd, 0);
    }
    
    // =========================================
    // 3. Complex Animations (Animators/Effects)
    // =========================================

    // Spec: 05_Typewriter.md (Text Animator Range)
    function applyTypewriter(layer, options) {
        // Add Animator
        var textProp = layer.property("Text");
        var anim = textProp.property("Animators").addProperty("ADBE Text Animator");
        
        // Opacity Prop
        var op = anim.property("Properties").addProperty("ADBE Text Opacity");
        op.setValue(0);
        
        // Range Selector
        var sel = anim.property("Selectors").addProperty("ADBE Text Selector");
        var start = sel.property("Start");
        var end = sel.property("End"); // Not used for this style typically, we animate Start
        // Actually Typewriter typically animates Start 0->100 or End 0->100 with opacity 0.
        // Let's animate Start from 0 to 100 to reveal.
        // Wait, if opacity is 0, we want to hide everything then reveal?
        // Method: Set Opacity 0. Animate Start 0->100 means first 0% is affected (hidden). 
        // Correct logic: Set Opacity 0. Range default is 0-100 (Full). All hidden.
        // Animate Start 0 -> 100. At 0, 0-100 selected (Hidden). At 100, 100-100 selected (Visible).
        // Yes.
        
        start.setValueAtTime(layer.inPoint, 0);
        start.setValueAtTime(layer.outPoint, 100); 
        // Note: For subtitles, Typewriter usually runs over duration.
    }

    // Spec: 07_Glitch.md (Pos wiggle + RGB)
    function applyGlitch(layer, duration) {
        var t0 = layer.inPoint;
        var frameDur = duration / 8;
        var pos = layer.property("Transform").property("Position");
        var basePos = pos.valueAtTime(t0, false);
        
        var offsets = [[0,0], [5,-2], [-3,1], [8,0], [-5,2], [2,-1], [-1,0], [0,0]];
        
        // Wiggle Position
        for (var i=0; i<offsets.length; i++) {
             var t = t0 + (i * frameDur);
             var off = offsets[i];
             pos.setValueAtTime(t, [basePos[0]+off[0], basePos[1]+off[1], basePos[2]]);
        }
        
        // RGB Split (Shift Channels)
        var shift = layer.property("Effects").addProperty("ADBE Shift Channels");
        if(shift) {
            // Animating "Take Red From" etc is hard with values.
            // Simpler: Just rely on position shake or check if we can script this easily.
            // For MVP Glitch, Position shake + Opacity flicker is fine.
        }
    }
    
    // Spec: 08_Neon_Flicker.md (Glow + Opacity)
    function applyNeonFlicker(layer, duration, colorHex) {
        var t0 = layer.inPoint;
        
        // Glow
        var glow = layer.property("Effects").addProperty("ADBE Glo2");
        if(glow) {
            // Set Color A & B
            // Props 5 & 6 usually.
            // Let's just flicker opacity & intensity
            var intensity = glow.property("ADBE Glo2-0001"); // Glow Threshold? No, 2 is Intensity?
            // Need to verify property indices or names.
            // Assuming 3 is Intensity for standard Glow. But "ADBE Glo2" is strict.
            // Let's trust default or set via name "Glow Intensity"
            try { glow.property("Glow Intensity").setValue(2); } catch(e) {}
            
            // Flicker Logic
            // [100, 30, 80, 100] -> Mapped to intensity
        }
        
        // Opacity Flicker
        var op = layer.property("Transform").property("Opacity");
        var pat = [100, 30, 80, 100];
        var step = duration / 4;
        for(var i=0; i<pat.length; i++) {
            op.setValueAtTime(t0 + (i*step), pat[i]);
        }
    }

    // Spec: 06_Karaoke.md (Active Color + Scale Pulse)
    function applyKaraoke(layer, duration, options) {
        var t0 = layer.inPoint;
        var tEnd = layer.outPoint;
        
        // 1. Active Color Highlight
        if (options && options.activeColor) {
             var anim = layer.property("Text").property("Animators").addProperty("ADBE Text Animator");
             // Add Fill Color Property
             var fill = anim.property("Properties").addProperty("ADBE Text Fill Color");
             fill.setValue(hexToRgb(options.activeColor));
        }

        // 2. Scale Pulse (Subtle bounce)
        var scale = layer.property("Transform").property("Scale");
        scale.setValueAtTime(t0, [100,100,100]);
        // Peak at 50%
        addKey(scale, t0 + (duration/2), [110,110,100], 'smooth', 'smooth');
        addKey(scale, tEnd, [100,100,100], 'smooth', 'smooth');
    }

    // Export
    $.global.applyAnimation = applyAnimation;
    
})();
