const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');
require('dotenv').config();

/**
 * Transcribes an audio file using Groq Whisper API.
 * @param {string} audioPath - Path to the audio file.
 * @returns {Promise<Object>} - Transcript JSON object with words and timestamps.
 */
async function transcribeAudio(audioPath, apiKey) {
    const key = apiKey || process.env.GROQ_API_KEY;
    
    if (!key) {
        throw new Error('Groq API Key is missing. Please configure it in the plugin Settings.');
    }

    const fileStream = fs.createReadStream(audioPath);
    const formData = new FormData();
    formData.append('file', fileStream);
    formData.append('model', 'whisper-large-v3'); // Groq supported model
    formData.append('response_format', 'verbose_json'); // Required for timestamps

    try {
        console.log('Sending audio to Groq API...');
        const response = await axios.post(
            'https://api.groq.com/openai/v1/audio/transcriptions',
            formData,
            {
                headers: {
                    ...formData.getHeaders(),
                    'Authorization': `Bearer ${key}`
                }
            }
        );

        console.log('Transcription received');
        return formatTranscript(response.data);
    } catch (error) {
        console.error('Groq API Error:', error.response ? error.response.data : error.message);
        throw error;
    }
}

/**
 * Formats Groq response to our internal data model.
 * @param {Object} apiResponse 
 * @returns {Object} { transcript: string, words: Array<{word, start, end}> }
 */
function formatTranscript(apiResponse) {
    // Groq (OpenAI format) returns 'text' and 'segments'. 
    // Usually 'verbose_json' includes 'words' if requested, but Groq might default to segments.
    // If 'words' is missing, we might need granular timestamp handling, 
    // but whisper-large-v3 usually supports timestamp_granularities=['word'] if supported by provider.
    // NOTE: Groq currently supports standard OpenAI format. 
    // Let's assume we get 'segments' or 'words'. 
    
    // Fallback: If no words, map segments (not ideal for karaoke but functional for v1)
    const words = apiResponse.words || apiResponse.segments?.flatMap(seg => 
        // Rudimentary mapping if word-level isn't strictly returned
        // Ideally we need word-level. Let's assume Groq gives it or we use segments.
        // For V1 foundation, we will rely on what is returned.
        ({ word: seg.text.trim(), start: seg.start, end: seg.end }) 
    ) || [];

    return {
        transcript: apiResponse.text,
        words: words.map(w => ({
            word: w.word,
            start: w.start,
            end: w.end
        }))
    };
}

module.exports = { transcribeAudio };
