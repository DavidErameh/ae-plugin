/**
 * PresetCard Component
 * Generates the HTML structure for a preset card using Adobe Native styles.
 * 
 * @param {Object} preset - { id, name, previewText, cssStyle }
 * @returns {HTMLElement}
 */
const createPresetCard = (preset) => {
    const card = document.createElement('div');
    card.className = 'preset-card';
    card.dataset.id = preset.id;
    
    // Preview Area
    const preview = document.createElement('div');
    preview.className = 'preset-preview';
    preview.innerHTML = preset.previewText || 'Abc';
    
    // Apply inline styles if provided (mocking the look)
    if (preset.cssStyle) {
        Object.assign(preview.style, preset.cssStyle);
    }
    
    // Label
    const label = document.createElement('div');
    label.className = 'preset-label';
    label.textContent = preset.name;
    
    card.appendChild(preview);
    card.appendChild(label);
    
    return card;
};

// Simple utility to manage selection state
const toggleSelection = (container, selectedCard) => {
    // Remove selected from all siblings
    const siblings = container.querySelectorAll('.preset-card');
    siblings.forEach(el => el.classList.remove('selected'));
    
    // Add to current
    selectedCard.classList.add('selected');
};

// Define global presets for V1
const DEFAULT_PRESETS = [
    { id: 'p1', name: 'Clean Minimal', cssStyle: { color: 'white', fontWeight: 'bold' } },
    { id: 'p2', name: 'Bold Outline', cssStyle: { color: 'black', textShadow: '-1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff' } },
    { id: 'p3', name: 'Neon Glow', cssStyle: { color: '#00d4ff', textShadow: '0 0 10px #00d4ff' } },
    { id: 'p4', name: 'Typewriter', cssStyle: { fontFamily: 'monospace', borderRight: '2px solid white' } },
    { id: 'p5', name: 'Gradient', cssStyle: { background: 'linear-gradient(to right, #00d4ff, #ff006e)', webkitBackgroundClip: 'text', color: 'transparent', fontWeight: '800' } },
    { id: 'p6', name: 'Glitch', cssStyle: { color: 'white', textShadow: '2px 0 red, -2px 0 blue' } }
];
