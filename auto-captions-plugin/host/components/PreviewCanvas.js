class PreviewCanvas {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.error(`Canvas element ${canvasId} not found`);
            return;
        }
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
    }

    render(text, style) {
        if (!this.ctx) return;

        // Clear
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Background (optional, for contrast)
        // this.ctx.fillStyle = "#1e1e1e"; // match panel bg? or transparent?
        // this.ctx.fillRect(0,0, this.width, this.height);

        // Center Point
        const cx = this.width / 2;
        const cy = this.height / 2;

        // Font Setup
        const fontSize = style.fontSize ? parseInt(style.fontSize) : 60;
        const fontFamily = style.fontFamily || "Arial";
        this.ctx.font = `${style.fontWeight || 'normal'} ${fontSize}px ${fontFamily}`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';

        // Effects: Shadow (must be set before drawing)
        if (style.shadow && style.shadow.enabled) {
            this.ctx.shadowColor = style.shadow.color || "rgba(0,0,0,0.5)";
            this.ctx.shadowBlur = style.shadow.blur || 0;
            this.ctx.shadowOffsetX = style.shadow.offsetX || 0;
            this.ctx.shadowOffsetY = style.shadow.offsetY || 0;
        } else {
            this.ctx.shadowColor = "transparent";
            this.ctx.shadowBlur = 0;
            this.ctx.shadowOffsetX = 0;
            this.ctx.shadowOffsetY = 0;
        }

        // Draw Stroke (Behind fill usually, or on top depending on style)
        // Standard AE logic: Stroke can be over or under. We'll do simple under-stroke first or standard stroke.
        if (style.stroke && style.stroke.enabled) {
            this.ctx.strokeStyle = style.stroke.color || "#000000";
            this.ctx.lineWidth = style.stroke.width || 2;
            this.ctx.strokeText(text, cx, cy);
        }

        // Draw Fill
        this.ctx.fillStyle = style.color || "#ffffff";
        this.ctx.fillText(text, cx, cy);
    }
}
