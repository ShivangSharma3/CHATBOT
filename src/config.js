require('dotenv').config();
const logger = require('./logger');

class Config {
    static GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
    static MODEL_NAME = "gemini-1.5-flash"; // Working model from API test
    static PORT = process.env.PORT || 3000;
    static API_TIMEOUT = 15000; // Increased to 15 seconds for better reliability
    static USE_DIRECT_API = true; // Use direct Google AI SDK instead of LangChain
    
    static validate() {
        if (!this.GOOGLE_API_KEY) {
            throw new Error("GOOGLE_API_KEY not found in environment variables");
        }
        
        if (this.GOOGLE_API_KEY.length < 30) {
            console.error("⚠️  API key appears to be too short");
        }
        
        // Validate API key format
        if (!this.GOOGLE_API_KEY.startsWith('AIza')) {
            console.error("⚠️  API key format may be invalid");
        }
    }
}

module.exports = Config;
