class PresetManager {
    constructor() {
        this.presets = {
            trending: [],
            "my-presets": [],
            imported: []
        };
        this.STORAGE_KEY_USER = "autoCaptions_userPresets";
        this.STORAGE_KEY_IMPORTED = "autoCaptions_importedPresets";
    }

    async loadPresets() {
        // 1. Load Defaults (Trending)
        this.presets.trending = this.getDefaultPresets();

        // 2. Load User Presets
        const userSaved = localStorage.getItem(this.STORAGE_KEY_USER);
        this.presets["my-presets"] = userSaved ? JSON.parse(userSaved) : [];

        // 3. Load Imported Presets
        const importedSaved = localStorage.getItem(this.STORAGE_KEY_IMPORTED);
        this.presets.imported = importedSaved ? JSON.parse(importedSaved) : [];

        console.log("Presets loaded:", this.presets);
    }

    getPresetsByCategory(category) {
        // Special categories stored in memory
        if (category === 'my-presets') return this.presets['my-presets'] || [];
        if (category === 'imported') return this.presets.imported || [];
        
        // Trending shows ALL defaults
        if (category === 'trending') return this.presets.trending || [];
        
        // Filter defaults by specific category (creative, gaming, music, narrative)
        const defaults = this.presets.trending || [];
        return defaults.filter(p => p.category === category);
    }

    saveUserPreset(preset) {
        // Ensure ID and Category
        const newPreset = {
            ...preset,
            id: preset.id || `user_${Date.now()}`,
            category: "my-presets",
            dateCreated: new Date().toISOString()
        };

        this.presets["my-presets"].push(newPreset);
        this._saveToStorage();
        return newPreset;
    }

    deleteUserPreset(presetId) {
        this.presets["my-presets"] = this.presets["my-presets"].filter(p => p.id !== presetId);
        this._saveToStorage();
    }

    _saveToStorage() {
        localStorage.setItem(this.STORAGE_KEY_USER, JSON.stringify(this.presets["my-presets"]));
        localStorage.setItem(this.STORAGE_KEY_IMPORTED, JSON.stringify(this.presets.imported));
    }

    // --- Import / Export ---

    // --- Import / Export ---

    exportPreset(presetId) {
        // Find preset in any category
        let preset = null;
        for (const cat of Object.keys(this.presets)) {
            const found = this.presets[cat].find(p => p.id === presetId);
            if (found) { preset = found; break; }
        }

        if (!preset) return false;

        const exportData = {
            version: "2.0",
            metadata: {
                name: preset.name,
                author: preset.author || "User",
                description: preset.description || "Auto Captions Preset",
                tags: preset.tags || [],
                createdAt: new Date().toISOString(),
                // P2: thumbnail could go here as data URL if we captured it
                downloads: 0
            },
            preset: {
                cssStyle: preset.cssStyle,
                animation: preset.animation || {},
                // Future: positioning, etc.
            }
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${preset.name.replace(/\s+/g, "_")}.accpreset`;
        a.click();
        URL.revokeObjectURL(url);
        return true;
    }

    /**
     * Validates the structure of an imported preset object.
     * @param {Object} data - The parsed JSON data
     * @returns {Object} - { valid: boolean, error: string|null }
     */
    validatePreset(data) {
        if (!data) return { valid: false, error: "No data provided" };
        
        // 1. Root Structure
        if (!data.version) return { valid: false, error: "Missing 'version' field" };
        if (!data.preset) return { valid: false, error: "Missing 'preset' object" };
        if (!data.metadata) return { valid: false, error: "Missing 'metadata' object" };

        // 2. Version Check (Strict 2.x)
        if (!data.version.startsWith("2.")) {
            return { valid: false, error: `Incompatible version: ${data.version}. Expected 2.x` };
        }

        // 3. Metadata
        if (!data.metadata.name || typeof data.metadata.name !== 'string') {
            return { valid: false, error: "Invalid or missing 'metadata.name'" };
        }

        // 4. Preset Styles
        if (!data.preset.cssStyle || typeof data.preset.cssStyle !== 'object') {
            return { valid: false, error: "Invalid or missing 'preset.cssStyle'" };
        }

        return { valid: true, error: null };
    }

    importPreset(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            
            // Comprehensive Validation
            const validation = this.validatePreset(data);
            if (!validation.valid) {
                throw new Error(validation.error);
            }

            // Construct Internal Preset Object
            const newPreset = {
                id: `imported_${Date.now()}`,
                name: data.metadata.name,
                author: data.metadata.author,
                category: "imported",
                cssStyle: data.preset.cssStyle,
                animation: data.preset.animation || {},
                description: data.metadata.description || "Imported Style",
                tags: data.metadata.tags || [],
                importedAt: new Date().toISOString(),
                originalVersion: data.version
            };

            this.presets.imported.push(newPreset);
            this._saveToStorage();
            return { success: true, preset: newPreset };

        } catch (e) {
            console.error("Import failed:", e);
            return { success: false, error: e.message };
        }
    }

    getDefaultPresets() {
        return [
            // 1. Social Media Bold
            {
                id: "preset_social_bold",
                name: "Social Media Bold",
                category: "trending",
                trending: true,
                downloads: "2.4k",
                cssStyle: {
                    color: "#FFFFFF",
                    fontSize: "72px",
                    fontFamily: "Montserrat-Bold, Impact, sans-serif",
                    stroke: { enabled: true, color: "#000000", width: 8 },
                    shadow: { enabled: true, color: "#000000", blur: 4, distance: 8, opacity: 75 }
                },
                animation: { type: "scale-pop", duration: 0.3, easing: "easeOut" }
            },
            // 2. Corporate Clean
            {
                id: "preset_corporate_clean",
                name: "Corporate Clean",
                category: "trending",
                downloads: "1.2k",
                cssStyle: {
                    color: "#FFFFFF",
                    fontSize: "56px",
                    fontFamily: "Roboto-Medium, Arial, sans-serif",
                    stroke: { enabled: false },
                    shadow: { enabled: true, color: "#000000", blur: 8, distance: 4, opacity: 40 }
                },
                animation: { type: "fade", duration: 0.4, easing: "easeOut" }
            },
            // 3. Neon Glow
            {
                id: "preset_neon_glow",
                name: "Neon Glow",
                category: "trending",
                trending: true,
                downloads: "1.8k",
                cssStyle: {
                    color: "#00D4FF",
                    fontSize: "68px",
                    fontFamily: "Orbitron-Bold, Arial, sans-serif",
                    stroke: { enabled: true, color: "#001419", width: 3 },
                    shadow: { enabled: false },
                    glow: { enabled: true, color: "#00D4FF", intensity: 80, radius: 30, opacity: 90 }
                },
                animation: { type: "neon-flicker", duration: 0.3, easing: "linear" }
            },
            // 4. Retro Wave
            {
                id: "preset_retro_wave",
                name: "Retro Wave",
                category: "creative",
                downloads: "950",
                cssStyle: {
                    color: "#FF006E",
                    fontSize: "70px",
                    fontFamily: "Audiowide-Regular, Arial, sans-serif",
                    stroke: { enabled: true, color: "#00D4FF", width: 4 },
                    shadow: { enabled: true, color: "#1A0011", blur: 12, distance: 6, opacity: 60 },
                    glow: { enabled: true, color: "#FF006E", intensity: 60, radius: 25, opacity: 80 }
                },
                animation: { type: "fade", duration: 0.5, easing: "easeInOut" }
            },
            // 5. Minimal White
            {
                id: "preset_minimal_white",
                name: "Minimal White",
                category: "trending",
                downloads: "5k",
                cssStyle: {
                    color: "#FFFFFF",
                    fontSize: "48px",
                    fontFamily: "Inter-Regular, Helvetica, sans-serif",
                    stroke: { enabled: false },
                    shadow: { enabled: true, color: "#000000", blur: 6, distance: 2, opacity: 30 }
                },
                animation: { type: "fade", duration: 0.3, easing: "easeOut" }
            },
            // 6. Gaming Alert
            {
                id: "preset_gaming_alert",
                name: "Gaming Alert",
                category: "gaming",
                downloads: "1.5k",
                cssStyle: {
                    color: "#FF4444",
                    fontSize: "80px",
                    fontFamily: "BebasNeue-Regular, Impact, sans-serif",
                    stroke: { enabled: true, color: "#FFFFFF", width: 6 },
                    shadow: { enabled: true, color: "#000000", blur: 4, distance: 8, opacity: 80 },
                    glow: { enabled: true, color: "#FF4444", intensity: 50, radius: 20, opacity: 70 }
                },
                animation: { type: "scale-pop", duration: 0.25, easing: "easeOutBack" }
            },
            // 7. Glitch Effect
            {
                id: "preset_glitch_effect",
                name: "Glitch Effect",
                category: "creative",
                downloads: "800",
                cssStyle: {
                    color: "#FFFFFF",
                    fontSize: "72px",
                    fontFamily: "VT323-Regular, Courier New, monospace",
                    stroke: { enabled: false },
                    shadow: { enabled: false }
                },
                animation: { type: "glitch", duration: 0.2, easing: "linear" }
            },
            // 8. 3D Pop
            {
                id: "preset_3d_pop",
                name: "3D Pop",
                category: "creative",
                downloads: "1.1k",
                cssStyle: {
                    color: "#FFFFFF",
                    fontSize: "72px",
                    fontFamily: "Poppins-Bold, Arial, sans-serif",
                    stroke: { enabled: true, color: "#000000", width: 4 },
                    shadow: { enabled: true, color: "#1A1A1A", blur: 0, distance: 12, opacity: 100 }
                },
                animation: { type: "scale-pop", duration: 0.35, easing: "easeOutBack" }
            },
            // 9. Karaoke Style
            {
                id: "preset_karaoke_style",
                name: "Karaoke Style",
                category: "music",
                downloads: "900",
                cssStyle: {
                    color: "#666666",
                    activeColor: "#00D4FF",
                    fontSize: "60px",
                    fontFamily: "Nunito-Bold, Arial, sans-serif",
                    stroke: { enabled: true, color: "#000000", width: 4 },
                    shadow: { enabled: true, color: "#000000", blur: 6, distance: 4, opacity: 60 },
                    glow: { enabled: true, color: "#00D4FF", intensity: 40, radius: 15, opacity: 80, activeOnly: true }
                },
                animation: { type: "karaoke", duration: "per-word", easing: "linear" }
            },
            // 10. Typewriter
            {
                id: "preset_typewriter",
                name: "Typewriter",
                category: "narrative",
                downloads: "700",
                cssStyle: {
                    color: "#00FF00",
                    fontSize: "48px",
                    fontFamily: "SourceCodePro-Regular, Courier New, monospace",
                    stroke: { enabled: false },
                    shadow: { enabled: false },
                    glow: { enabled: true, color: "#00FF00", intensity: 30, radius: 10, opacity: 50 }
                },
                animation: { type: "typewriter", charDelay: 0.05, cursorBlink: true, cursorChar: "|" }
            }
        ];
    }
}

// Export specific instance or class based on environment
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PresetManager;
} else {
    window.PresetManager = PresetManager;
}
