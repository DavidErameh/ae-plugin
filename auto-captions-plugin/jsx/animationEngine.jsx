function applyAnimation(layer, type, duration, speed) {
    if (!layer || !type) return;
    
    var fps = layer.containingComp.frameRate;
    var inPoint = layer.inPoint;
    var outPoint = layer.outPoint;
    var dur = (duration || 0.5) / (speed || 1.0);
    
    // Ensure Property Groups
    var transform = layer.transform;
    var opacity = transform.opacity;
    var scale = transform.scale;
    var position = transform.position;
    
    // Clear existing keyframes (basic cleanup)
    if(opacity.numKeys > 0) {
        for(var i=opacity.numKeys; i>=1; i--) opacity.removeKey(i);
    }
    if(scale.numKeys > 0) {
        for(var i=scale.numKeys; i>=1; i--) scale.removeKey(i);
    }
    if(position.numKeys > 0) {
        for(var i=position.numKeys; i>=1; i--) position.removeKey(i);
    }

    // Apply specific strategy
    switch (type) {
        case 'fade':
            opacity.setValueAtTime(inPoint, 0);
            opacity.setValueAtTime(inPoint + dur, 100);
            // setEase(opacity, 1, 2); // Helper if available
            break;
            
        case 'scale':
            // Pop effect: 0 -> 110 -> 100
            scale.setValueAtTime(inPoint, [0, 0]);
            scale.setValueAtTime(inPoint + (dur * 0.7), [110, 110]);
            scale.setValueAtTime(inPoint + dur, [100, 100]);
            break;
            
        case 'slide':
            var startPos = position.valueAtTime(inPoint, false);
            position.setValueAtTime(inPoint, [startPos[0], startPos[1] + 100]);
            position.setValueAtTime(inPoint + dur, startPos);
            
            // Add Opacity Fade too for smoothness
            opacity.setValueAtTime(inPoint, 0);
            opacity.setValueAtTime(inPoint + dur * 0.5, 100);
            break;
            
        case 'glitch':
            // Scale Jitter
            var wiggleExpr = "wiggle(10, 20)";
            position.expression = wiggleExpr;
            
            // Opacity Flicker
            opacity.expression = "wiggle(50, 50)";
            break;
            
        default:
            // Default Fade
            opacity.setValueAtTime(inPoint, 0);
            opacity.setValueAtTime(inPoint + dur, 100);
            break;
    }
}

// Ensure global scope
$.global.applyAnimation = applyAnimation;
