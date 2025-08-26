const express = require('express');
const cors = require('cors');
const path = require('path');
const SimpleChatbot = require('./simple-chatbot'); // Use SimpleChatbot
const Config = require('./config');

const app = express();
let chatbot;

// Initialize chatbot
try {
    chatbot = new SimpleChatbot();
    chatbot.addSystemMessage("You are a helpful AI assistant. Be concise and friendly in your responses.");
    console.log("✅ Web server chatbot initialized successfully");
} catch (error) {
    console.error("❌ Failed to initialize web server chatbot:", error.message);
    process.exit(1);
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Chat endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const { message } = req.body;
        
        if (!message) {
            return res.status(400).json({ error: 'Message is required' });
        }
        
        const response = await chatbot.chat(message);
        res.json({ response });
        
    } catch (error) {
        console.error('Chat API error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Clear history endpoint
app.post('/api/clear', (req, res) => {
    try {
        chatbot.clearHistory();
        chatbot.addSystemMessage("You are a helpful AI assistant. Be concise and friendly in your responses.");
        res.json({ message: 'History cleared' });
    } catch (error) {
        console.error('Failed to clear history:', error);
        res.status(500).json({ error: 'Failed to clear history' });
    }
});

// Get chat history endpoint
app.get('/api/history', (req, res) => {
    try {
        const history = chatbot.getHistory();
        res.json({ history });
    } catch (error) {
        console.error('Failed to get history:', error);
        res.status(500).json({ error: 'Failed to get history' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        model: Config.MODEL_NAME,
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Express error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
});

const PORT = Config.PORT;
app.listen(PORT, () => {
    console.log(`🚀 Gemini Chatbot Server running on http://localhost:${PORT}`);
    console.log(`🌐 Open your browser and visit: http://localhost:${PORT}`);
    console.log(`📱 The web interface is ready to use!`);
});

module.exports = app;
