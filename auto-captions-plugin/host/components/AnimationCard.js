function createAnimationCard(animation, isSelected, onClick) {
    const card = document.createElement('div');
    // Ensure strict V2 class usage
    card.className = `animation-card ${isSelected ? 'selected' : ''}`;
    
    // Live Text Preview (future-proofed for canvas)
    const preview = document.createElement('div');
    preview.className = 'anim-preview';
    // "ABC" preview as per Design Doc
    preview.textContent = "ABC"; 
    
    // 12px Label
    const label = document.createElement('div');
    label.className = 'anim-label';
    label.textContent = animation.name;
    
    // Optional: Add selection checkmark if needed (Design Doc mentions it for future, but border is primary)
    if (isSelected) {
        // const check = document.createElement('div');
        // check.className = 'icon-check';
        // card.appendChild(check);
    }
    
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
