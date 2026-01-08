function createAnimationCard(animation, isSelected, onClick) {
    const card = document.createElement('div');
    card.className = `animation-card ${isSelected ? 'selected' : ''}`;
    
    // Preview Content (Simplified for now - could be a mini canvas in future)
    const preview = document.createElement('div');
    preview.className = 'anim-preview';
    preview.textContent = "ABC"; // Placeholder for animation preview
    
    // Label
    const label = document.createElement('div');
    label.className = 'anim-label';
    label.textContent = animation.name;
    
    card.appendChild(preview);
    card.appendChild(label);
    
    card.addEventListener('click', onClick);
    
    return card;
}

// Global factory if needed or just use this file to defining styles mainly?
// Actually simpler to just have a function like createPresetCard
window.createAnimationCard = createAnimationCard;

// Add styles if not present (although styles.css should handle it, we'll ensure specific overrides here if needed)
// For now, relying on styles.css classes .animation-card
