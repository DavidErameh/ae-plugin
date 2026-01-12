/**
 * PresetCard Component
 * Generates the HTML structure for a preset card using Adobe Native styles.
 * 
 * @param {Object} preset - { id, name, category, cssStyle, ... }
 * @returns {HTMLElement}
 */
const createPresetCard = (preset) => {
    const card = document.createElement('div');
    card.className = 'preset-card';
    card.dataset.id = preset.id;
    card.dataset.category = preset.category;
    
    // Preview Area (Canvas)
    const previewContainer = document.createElement('div');
    previewContainer.className = 'preset-preview';
    // Canvas size matches CSS dimensions for the preview area roughly
    const canvas = document.createElement('canvas');
    canvas.width = 110;
    canvas.height = 70; // Leave space for label
    previewContainer.appendChild(canvas);
    
    // Render Preview
    if (window.PreviewCanvas && preset.cssStyle) {
        // Use timeout to ensure context is ready if needed, or just run
        // Scaling font down for card
        const cardStyle = { ...preset.cssStyle, fontSize: '40px' }; 
        window.PreviewCanvas.renderOnCanvas(canvas, "Abc", cardStyle);
    }
    
    // Label
    const label = document.createElement('div');
    label.className = 'preset-label';
    label.textContent = preset.name;
    
    // Delete Button (Only for My Presets)
    if (preset.category === 'my-presets') {
        const deleteBtn = document.createElement('button');
        deleteBtn.innerHTML = '×';
        deleteBtn.className = 'btn-delete-preset';
        deleteBtn.title = 'Delete Preset';
        deleteBtn.style.cssText = `
            position: absolute;
            top: 2px;
            right: 2px;
            background: rgba(0,0,0,0.5);
            color: white;
            border: none;
            border-radius: 50%;
            width: 16px;
            height: 16px;
            font-size: 12px;
            line-height: 1;
            cursor: pointer;
            display: none; /* Show on hover */
            align-items: center;
            justify-content: center;
        `;
        
        card.appendChild(deleteBtn);
        
        // Show/Hide on hover
        card.addEventListener('mouseenter', () => deleteBtn.style.display = 'flex');
        card.addEventListener('mouseleave', () => deleteBtn.style.display = 'none');
        
        // Stop propagation to prevent selecting card when deleting
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            // Dispatch delete event for app.js to handle
            const event = new CustomEvent('delete-preset', { detail: { id: preset.id, name: preset.name } });
            window.dispatchEvent(event);
        });
    }
    
    card.appendChild(previewContainer);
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
