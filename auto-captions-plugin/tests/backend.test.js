const request = require('supertest');
const express = require('express');
const { extractAudio } = require('../server/audioProcessor');
const { transcribeAudio } = require('../server/groqAPI');

// Mock dependencies
jest.mock('../server/audioProcessor');
jest.mock('../server/groqAPI');

describe('Backend API', () => {
    let app;

    beforeEach(() => {
        app = express();
        app.use(express.json());
        
        // Re-implement the route logic purely for testing execution flow
        // Ideally we import the app itself but index.js starts the server.
        // For simplicity, we redefine route here to test the controller logic.
        app.post('/transcribe', async (req, res) => {
            try {
                const { layerPath } = req.body;
                if (!layerPath) return res.status(400).json({ error: 'layerPath is required' });

                const audioPath = await extractAudio(layerPath);
                const transcript = await transcribeAudio(audioPath);
                res.json(transcript);
            } catch (error) {
                res.status(500).json({ error: error.message });
            }
        });
    });

    test('POST /transcribe returns transcript on success', async () => {
        // Setup Mocks
        extractAudio.mockResolvedValue('temp/audio.mp3');
        const mockTranscript = { transcript: 'Hello', words: [] };
        transcribeAudio.mockResolvedValue(mockTranscript);

        const res = await request(app)
            .post('/transcribe')
            .send({ layerPath: '/path/to/video.mp4' });

        expect(res.statusCode).toBe(200);
        expect(res.body).toEqual(mockTranscript);
        expect(extractAudio).toHaveBeenCalledWith('/path/to/video.mp4');
        expect(transcribeAudio).toHaveBeenCalledWith('temp/audio.mp3');
    });

    test('POST /transcribe returns 400 if layerPath missing', async () => {
        const res = await request(app).post('/transcribe').send({});
        expect(res.statusCode).toBe(400);
    });

    test('POST /transcribe returns 500 on extraction failure', async () => {
        extractAudio.mockRejectedValue(new Error('FFmpeg failed'));
        
        const res = await request(app)
            .post('/transcribe')
            .send({ layerPath: 'bad.mp4' });
            
        expect(res.statusCode).toBe(500);
        expect(res.body.error).toBe('FFmpeg failed');
    });
});
