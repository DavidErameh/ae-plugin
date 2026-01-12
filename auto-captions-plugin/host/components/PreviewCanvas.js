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

    static renderOnCanvas(canvas, text, style) {
        if (!canvas) return;
        const width = canvas.width;
        const height = canvas.height;
        const ctx = canvas.getContext('2d');
        
        // Clear
        ctx.clearRect(0, 0, width, height);

        const cx = width / 2;
        const cy = height / 2;

        const fontSize = style.fontSize ? parseInt(style.fontSize) : (height * 0.5); // auto-scale
        const fontFamily = style.fontFamily || "Arial";
        ctx.font = `${style.fontWeight || 'normal'} ${fontSize}px ${fontFamily}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // 1. Glow
        if (style.glow && style.glow.enabled) {
            ctx.save();
            ctx.shadowColor = style.glow.color || "#00D4FF";
            ctx.shadowBlur = style.glow.radius || 20;
            ctx.fillStyle = style.glow.color || "#00D4FF"; 
            ctx.fillText(text, cx, cy);
            ctx.restore();
        }

        // 2. Shadow
        if (style.shadow && style.shadow.enabled) {
            ctx.save();
            ctx.shadowColor = style.shadow.color || "rgba(0,0,0,0.5)";
            ctx.shadowBlur = style.shadow.blur || 0;
            ctx.shadowOffsetX = style.shadow.distance ? style.shadow.distance * 0.7 : 5;
            ctx.shadowOffsetY = style.shadow.distance ? style.shadow.distance * 0.7 : 5;
            ctx.fillStyle = style.color || "#ffffff";
            ctx.fillText(text, cx, cy);
            ctx.restore();
        }

        // 3. Main
        ctx.shadowColor = "transparent";
        if (style.stroke && style.stroke.enabled) {
            ctx.strokeStyle = style.stroke.color || "#000000";
            ctx.lineWidth = style.stroke.width || 2;
            ctx.strokeText(text, cx, cy);
        }

        ctx.fillStyle = style.color || "#ffffff";
        ctx.fillText(text, cx, cy);
    }

    render(text, style) {
        if (!this.ctx) return;

        // Clear
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Center Point
        const cx = this.width / 2;
        const cy = this.height / 2;

        // Font Setup
        const fontSize = style.fontSize ? parseInt(style.fontSize) : 60;
        const fontFamily = style.fontFamily || "Arial";
        this.ctx.font = `${style.fontWeight || 'normal'} ${fontSize}px ${fontFamily}`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';

        // 1. Glow Pass (Behind everything)
        if (style.glow && style.glow.enabled) {
            this.ctx.save();
            this.ctx.shadowColor = style.glow.color || "#00D4FF";
            this.ctx.shadowBlur = style.glow.radius || 20;
            this.ctx.shadowOffsetX = 0;
            this.ctx.shadowOffsetY = 0;
            // Draw multiple times for intensity if needed, or just once with high blur
            // We use the glow color as fill to maximize the glow effect behind
            this.ctx.fillStyle = style.glow.color || "#00D4FF"; 
            this.ctx.fillText(text, cx, cy);
            this.ctx.restore();
        }

        // 2. Drop Shadow Pass
        if (style.shadow && style.shadow.enabled) {
            this.ctx.save();
            this.ctx.shadowColor = style.shadow.color || "rgba(0,0,0,0.5)";
            this.ctx.shadowBlur = style.shadow.blur || 0;
            this.ctx.shadowOffsetX = style.shadow.distance ? style.shadow.distance * 0.7 : 5; // Approx angle
            this.ctx.shadowOffsetY = style.shadow.distance ? style.shadow.distance * 0.7 : 5;
            this.ctx.fillStyle = style.color || "#ffffff"; // Use main color to mask properly if needed
            this.ctx.fillText(text, cx, cy);
            this.ctx.restore();
        }

        // 3. Main Text (Stroke & Fill)
        // Note: No shadow on this pass to avoid double shadows
        this.ctx.shadowColor = "transparent";

        if (style.stroke && style.stroke.enabled) {
            this.ctx.strokeStyle = style.stroke.color || "#000000";
            this.ctx.lineWidth = style.stroke.width || 2;
            this.ctx.strokeText(text, cx, cy);
        }

        this.ctx.fillStyle = style.color || "#ffffff";
        this.ctx.fillText(text, cx, cy);
    }
}
