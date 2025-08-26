const express = require('express');
const cors = require('cors');
const path = require('path');
const GeminiChatbot = require('./chatbot');
const Config = require('./config');
const logger = require('./logger');

logger.info("Starting Express application");

const app = express();
let chatbot;

// Initialize chatbot
try {
    logger.info("Initializing chatbot for web server");
    chatbot = new GeminiChatbot();
    chatbot.addSystemMessage("You are a helpful AI assistant. Be concise and friendly in your responses.");
    logger.success("Web server chatbot initialized successfully");
} catch (error) {
    logger.error("Failed to initialize web server chatbot", error);
    process.exit(1);
}

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Request logging middleware
app.use((req, res, next) => {
    logger.debug("HTTP Request", {
        method: req.method,
        url: req.url,
        ip: req.ip,
        userAgent: req.get('User-Agent')
    });
    next();
});

// Chat endpoint
app.post('/api/chat', async (req, res) => {
    const startTime = Date.now();
    logger.info("Chat API endpoint called", { body: req.body });
    
    try {
        const { message } = req.body;
        
        if (!message) {
            logger.error("Chat API: Missing message in request body");
            return res.status(400).json({ error: 'Message is required' });
        }
        
        logger.info("Processing chat API request", { message });
        const response = await chatbot.chat(message);
        
        const responseTime = Date.now() - startTime;
        logger.success("Chat API request completed", {
            message,
            responseTime: `${responseTime}ms`,
            responseLength: response.length
        });
        
        res.json({ response });
        
    } catch (error) {
        const responseTime = Date.now() - startTime;
        logger.error("Chat API request failed", error, {
            requestBody: req.body,
            responseTime: `${responseTime}ms`
        });
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Clear history endpoint
app.post('/api/clear', (req, res) => {
    logger.info("Clear history API endpoint called");
    try {
        chatbot.clearHistory();
        chatbot.addSystemMessage("You are a helpful AI assistant. Be concise and friendly in your responses.");
        logger.success("History cleared via API");
        res.json({ message: 'History cleared' });
    } catch (error) {
        logger.error("Failed to clear history via API", error);
        res.status(500).json({ error: 'Failed to clear history' });
    }
});

// Get chat history endpoint
app.get('/api/history', (req, res) => {
    logger.info("Get history API endpoint called");
    try {
        const history = chatbot.getHistory();
        logger.debug("Retrieved history via API", { historyLength: history.length });
        res.json({ history });
    } catch (error) {
        logger.error("Failed to get history via API", error);
        res.status(500).json({ error: 'Failed to get history' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    logger.debug("Health check endpoint called");
    res.json({ 
        status: 'OK', 
        model: Config.MODEL_NAME,
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Serve main page
app.get('/', (req, res) => {
    logger.debug("Serving main page");
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Error handling middleware
app.use((error, req, res, next) => {
    logger.error("Express error handler", error, {
        url: req.url,
        method: req.method
    });
    res.status(500).json({ error: 'Internal server error' });
});

const PORT = Config.PORT;
app.listen(PORT, () => {
    logger.success("Express server started", {
        port: PORT,
        model: Config.MODEL_NAME,
        environment: process.env.NODE_ENV || 'development'
    });
    
    console.log(`🚀 Gemini Chatbot running on http://localhost:${PORT}`);
    console.log(`🌐 Web interface: http://localhost:${PORT}`);
    console.log(`🔌 API endpoint: http://localhost:${PORT}/api/chat`);
    console.log(`📋 Model: ${Config.MODEL_NAME} (Free Tier)`);
    console.log(`📝 Logs are saved to: ${path.join(__dirname, '../logs')}`);
    console.log("\n💡 Importance of Language Models:");
    console.log("   • Understand context and maintain conversation flow");
    console.log("   • Generate human-like, contextually relevant responses");
    console.log("   • Process natural language input effectively");
    console.log("   • Learn from conversation patterns for better responses\n");
});

module.exports = app;
