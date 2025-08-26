const { ChatGoogleGenerativeAI } = require('@langchain/google-genai');
const { HumanMessage, SystemMessage, AIMessage } = require('@langchain/core/messages');
const Config = require('./config');
const logger = require('./logger');

class GeminiChatbot {
    constructor() {
        logger.info("Initializing GeminiChatbot...");
        
        try {
            Config.validate();
            
            logger.debug("Creating ChatGoogleGenerativeAI instance", {
                model: Config.MODEL_NAME,
                hasApiKey: !!Config.GOOGLE_API_KEY,
                apiKeyPrefix: Config.GOOGLE_API_KEY?.substring(0, 10) + "..."
            });
            
            this.llm = new ChatGoogleGenerativeAI({
                model: Config.MODEL_NAME,
                apiKey: Config.GOOGLE_API_KEY,
                temperature: 0.7,
                maxOutputTokens: 1024,
                timeout: Config.API_TIMEOUT,
            });
            
            this.conversationHistory = [];
            logger.success("Gemini chatbot initialized successfully");
            
        } catch (error) {
            logger.error("Failed to initialize GeminiChatbot", error);
            throw error;
        }
    }
    
    addSystemMessage(content) {
        logger.debug("Adding system message", { content });
        this.conversationHistory.push(new SystemMessage(content));
        logger.info("System message added to conversation history");
    }
    
    async chat(userInput) {
        const startTime = Date.now();
        logger.info("Processing chat request", { userInput, historyLength: this.conversationHistory.length });
        
        try {
            // Add user message to history
            this.conversationHistory.push(new HumanMessage(userInput));
            logger.debug("User message added to history");
            
            // Limit conversation history to prevent token overflow
            if (this.conversationHistory.length > 20) {
                const originalLength = this.conversationHistory.length;
                this.conversationHistory = [
                    this.conversationHistory[0], // Keep system message
                    ...this.conversationHistory.slice(-19) // Keep last 19 messages
                ];
                logger.debug("Trimmed conversation history", {
                    originalLength,
                    newLength: this.conversationHistory.length
                });
            }
            
            logger.info("Sending request to Gemini API...", {
                messageCount: this.conversationHistory.length,
                model: Config.MODEL_NAME,
                timeout: Config.API_TIMEOUT
            });
            
            // Create a timeout promise
            const timeoutPromise = new Promise((_, reject) => {
                setTimeout(() => {
                    reject(new Error(`API call timed out after ${Config.API_TIMEOUT}ms`));
                }, Config.API_TIMEOUT);
            });
            
            // Race between API call and timeout
            const response = await Promise.race([
                this.llm.invoke(this.conversationHistory),
                timeoutPromise
            ]);
            
            const responseTime = Date.now() - startTime;
            logger.success("Received response from Gemini API", {
                responseTime: `${responseTime}ms`,
                responseLength: response.content?.length || 0,
                responsePreview: response.content?.substring(0, 100) + "..."
            });
            
            // Add assistant response to history
            this.conversationHistory.push(new AIMessage(response.content));
            
            logger.info("Chat request completed successfully", {
                totalTime: `${responseTime}ms`,
                finalHistoryLength: this.conversationHistory.length
            });
            
            return response.content;
            
        } catch (error) {
            const responseTime = Date.now() - startTime;
            logger.error("Error in chat method", error, {
                userInput,
                responseTime: `${responseTime}ms`,
                historyLength: this.conversationHistory.length,
                errorType: error.constructor.name
            });
            
            // Handle specific API errors
            if (error.message.includes('timed out')) {
                logger.error("API call timed out");
                return "Sorry, the request timed out. The API might be slow or unavailable. Please try again.";
            } else if (error.message.includes('PERMISSION_DENIED')) {
                logger.error("API Permission denied - check API key");
                return "Sorry, there's an issue with the API key. Please check your Gemini API configuration.";
            } else if (error.message.includes('QUOTA_EXCEEDED')) {
                logger.error("API Quota exceeded");
                return "Sorry, the API quota has been exceeded. Please try again later.";
            } else if (error.message.includes('RATE_LIMIT_EXCEEDED')) {
                logger.error("API Rate limit exceeded");
                return "Sorry, too many requests. Please wait a moment and try again.";
            } else if (error.message.includes('INVALID_ARGUMENT')) {
                logger.error("Invalid API argument", { error: error.message });
                return "Sorry, there was an issue with the request format. Please try again.";
            } else if (error.message.includes('API_KEY_INVALID')) {
                logger.error("Invalid API key");
                return "Sorry, the API key appears to be invalid. Please check your configuration.";
            }
            
            return "Sorry, I encountered an error. Please try again.";
        }
    }
    
    clearHistory() {
        const previousLength = this.conversationHistory.length;
        this.conversationHistory = [];
        logger.info("Conversation history cleared", { previousLength });
    }
    
    getHistory() {
        const history = this.conversationHistory.map(msg => ({
            type: msg.constructor.name,
            content: msg.content
        }));
        
        logger.debug("Retrieved conversation history", { historyLength: history.length });
        return history;
    }
}

module.exports = GeminiChatbot;
