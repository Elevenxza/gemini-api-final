import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import cors from 'cors';
import { GoogleGenAI } from "@google/genai";

const app = express();
const upload = multer();

const ai = new GoogleGenAI({ apiKey: "AIzaSyDoaJmh5Kz8mxslPEqkiu1it5GzHccedkU" });
const GEMINI_MODEL = "gemini-2.5-flash";

app.use(express.json());
app.use(cors());

// === FITUR TEKS ===
app.post('/generate-text', async (req, res) => {
    const { prompt } = req.body;
    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: prompt
        });
        res.json({ result: response.text });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Jalankan Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server nyala di http://localhost:${PORT}`));