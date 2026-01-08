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
        if (!this.presets[category]) return [];
        return this.presets[category];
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
                author: "User", // Could be configurable
                createdAt: new Date().toISOString(),
                description: preset.description || "Auto Captions Preset"
            },
            preset: {
                cssStyle: preset.cssStyle,
                animation: preset.animation || {}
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

    importPreset(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            
            // Basic Validation
            if (!data.version || !data.preset || !data.metadata) {
                throw new Error("Invalid .accpreset format: Missing required fields");
            }

            // Construct Internal Preset Object
            const newPreset = {
                id: `imported_${Date.now()}`,
                name: data.metadata.name || "Imported Preset",
                category: "imported",
                cssStyle: data.preset.cssStyle || {},
                animation: data.preset.animation || {},
                description: data.metadata.description,
                importedAt: new Date().toISOString()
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
            {
                id: "trend_1",
                name: "Social Bold",
                category: "trending",
                cssStyle: {
                    color: "#ffffff",
                    fontSize: "60px",
                    fontFamily: "Impact, sans-serif",
                    stroke: { enabled: true, color: "#000000", width: 5 },
                    shadow: { enabled: true, color: "rgba(0,0,0,0.5)", blur: 10 }
                },
                downloads: "2.4k"
            },
            {
                id: "trend_2",
                name: "Neon Glow",
                category: "trending",
                cssStyle: {
                    color: "#00ffea",
                    fontSize: "55px",
                    fontFamily: "Arial, sans-serif",
                    stroke: { enabled: false },
                    shadow: { enabled: true, color: "#00ffea", blur: 20 }
                },
                downloads: "1.8k"
            },
            {
                id: "trend_3",
                name: "Clean White",
                category: "trending",
                cssStyle: {
                    color: "#ffffff",
                    fontSize: "50px",
                    fontFamily: "Helvetica, sans-serif",
                    stroke: { enabled: false },
                    shadow: { enabled: true, color: "rgba(0,0,0,0.3)", blur: 5 }
                },
                downloads: "5k"
            },
            {
                id: "trend_4",
                name: "Karaoke",
                category: "trending",
                cssStyle: {
                    color: "#ff00dd",
                    fontSize: "65px",
                    fontFamily: "Verdana, sans-serif",
                    stroke: { enabled: true, color: "#ffffff", width: 3 },
                    shadow: { enabled: false }
                },
                downloads: "900"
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
