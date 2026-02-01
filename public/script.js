const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

// Variabel untuk menyimpan ingatan percakapan
let conversationHistory = [];

form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Mencegah website reload
    const userMessage = input.value.trim();
    if (!userMessage) return;

    // 1. Tampilkan pesan User di layar
    appendMessage('user', userMessage);
    input.value = '';

    // Simpan pesan user ke ingatan
    conversationHistory.push({ role: 'user', text: userMessage });

    // 2. Tampilkan status "Sedang berpikir..."
    const loadingId = appendMessage('bot', 'Sedang mengetik...', true);

    try {
        // 3. Kirim ke Server (Backend)
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ conversation: conversationHistory })
        });

        const data = await response.json();

        // Hapus pesan "Sedang mengetik..."
        removeMessage(loadingId);

        if (data.result) {
            // 4. Tampilkan Balasan Gemini
            appendMessage('bot', data.result);
            // Simpan balasan Gemini ke ingatan
            conversationHistory.push({ role: 'model', text: data.result });
        } else {
            appendMessage('bot', 'Maaf, saya tidak mengerti.');
        }

    } catch (error) {
        removeMessage(loadingId);
        appendMessage('bot', 'Gagal terhubung ke server. Cek terminal VS Code kamu.');
        console.error(error);
    }
});

// --- Fungsi Bantuan untuk Mengatur Tampilan ---
function appendMessage(sender, text, isLoading = false) {
    const msgDiv = document.createElement('div');
    // Menambahkan class CSS (sesuai style.css bawaan)
    msgDiv.classList.add('message', sender === 'user' ? 'user-message' : 'bot-message'); 
    msgDiv.innerText = text;
    
    // ID khusus untuk pesan loading agar bisa dihapus
    const id = Math.random().toString(36).substring(7);
    if (isLoading) {
        msgDiv.id = id;
        msgDiv.style.fontStyle = 'italic';
        msgDiv.style.color = '#888';
    }

    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight; // Auto scroll ke bawah
    return id;
}

function removeMessage(id) {
    const element = document.getElementById(id);
    if (element) element.remove();
}