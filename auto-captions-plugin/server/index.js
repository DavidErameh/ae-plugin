const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const { extractAudio } = require('./audioProcessor');
const { transcribeAudio } = require('./groqAPI');

app.use(express.json());

app.get('/health', (req, res) => {
  res.send('OK');
});

app.post('/transcribe', async (req, res) => {
    try {
        const { layerPath, apiKey } = req.body;
        if (!layerPath) {
            return res.status(400).json({ error: 'layerPath is required' });
        }

        // 1. Extract Audio
        const audioPath = await extractAudio(layerPath);
        
        // 2. Transcribe
        const transcript = await transcribeAudio(audioPath, apiKey);

        // 3. Return Result
        res.json(transcript);

    } catch (error) {
        console.error('Transcription failed:', error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(port, () => {
  console.log(`Auto Captions Backend running on port ${port}`);
});
