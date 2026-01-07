const ffmpeg = require('fluent-ffmpeg');
const path = require('path');
const fs = require('fs');

/**
 * Extracts audio from a video file and saves it as MP3.
 * @param {string} videoPath - Absolute path to the video file.
 * @returns {Promise<string>} - Path to the generated audio file.
 */
async function extractAudio(videoPath) {
    return new Promise((resolve, reject) => {
        // Simple sanitization/check
        if (!fs.existsSync(videoPath)) {
            return reject(new Error(`Video file not found: ${videoPath}`));
        }

        const outputPath = path.resolve('temp', `audio_${Date.now()}.mp3`);
        
        // Ensure temp directory exists
        const tempDir = path.dirname(outputPath);
        if (!fs.existsSync(tempDir)) {
            fs.mkdirSync(tempDir, { recursive: true });
        }

        console.log(`Extracting audio from ${videoPath} to ${outputPath}`);

        ffmpeg(videoPath)
            .toFormat('mp3')
            .on('end', () => {
                console.log('Audio extraction complete');
                resolve(outputPath);
            })
            .on('error', (err) => {
                console.error('Error extracting audio:', err);
                reject(err);
            })
            .save(outputPath);
    });
}

module.exports = { extractAudio };
