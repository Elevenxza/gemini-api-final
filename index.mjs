import express from 'express';
import cors from 'cors';
import { GoogleGenAI } from "@google/genai";
import path from 'path';
import { fileURLToPath } from 'url';

// Setup agar folder 'public' bisa dibaca
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// --- PENTING: PASTE API KEY KAMU DI BAWAH INI ---
const ai = new GoogleGenAI({ apiKey: "AIzaSyDoaJmh5Kz8mxslPEqkiu1it5GzHccedkU" }); 
const GEMINI_MODEL = "gemini-2.5-flash";

app.use(cors());
app.use(express.json());

// 1. TUGAS BARU: Sajikan file Frontend (HTML/CSS/JS)
app.use(express.static(path.join(__dirname, 'public')));

// 2. ENDPOINT CHATBOT (Khusus untuk Web)
app.post('/api/chat', async (req, res) => {
    const { conversation } = req.body; // Menerima riwayat chat
    try {
        // Format pesan agar dimengerti Gemini
        const contents = conversation.map(msg => ({
            role: msg.role, // 'user' atau 'model'
            parts: [{ text: msg.text }]
        }));

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: contents
        });

        res.json({ result: response.text });
    } catch (e) {
        console.log(e);
        res.status(500).json({ error: e.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Website Chatbot siap di http://localhost:${PORT}`));