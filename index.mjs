import 'dotenv/config'; // Kurir pembaca .env
import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from "@google/genai";
import path from 'path';
import { fileURLToPath } from 'url';

// --- DEBUGGING (Pengecekan) ---
console.log("Mencoba membaca API KEY...");
if (!process.env.API_KEY) {
    console.error("❌ GAGAL! API Key tidak ditemukan. Cek file .env kamu!");
    process.exit(1); // Matikan server jika gagal
} else {
    console.log("✅ SUKSES! API Key ditemukan:", process.env.API_KEY.slice(0, 10) + "...");
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const GEMINI_MODEL = "gemini-2.5-flash";

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', async (req, res) => {
    const { conversation } = req.body;
    try {
        const contents = conversation.map(msg => ({
            role: msg.role,
            parts: [{ text: msg.text }]
        }));

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: contents
        });

        res.json({ result: response.text });
    } catch (e) {
        console.log("Error Gemini:", e.message);
        res.status(500).json({ error: e.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server Aman siap di http://localhost:${PORT}`));