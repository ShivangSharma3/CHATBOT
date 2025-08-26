const { GoogleGenerativeAI } = require('@google/generative-ai');
const Config = require('./config');

class SimpleChatbot {
    constructor() {
        Config.validate();
        
        this.genAI = new GoogleGenerativeAI(Config.GOOGLE_API_KEY);
        this.model = this.genAI.getGenerativeModel({ model: Config.MODEL_NAME });
        
        this.conversationHistory = [];
        this.systemMessage = "You are a helpful AI assistant. Be concise and friendly in your responses.";
    }
    
    addSystemMessage(content) {
        this.systemMessage = content;
    }
    
    async chat(userInput) {
        try {
            // Add user message to history
            this.conversationHistory.push({
                role: 'user',
                content: userInput
            });
            
            // Limit conversation history to prevent token overflow
            if (this.conversationHistory.length > 20) {
                this.conversationHistory = this.conversationHistory.slice(-19);
            }
            
            // Build the prompt with conversation history
            let prompt = this.systemMessage + "\n\nConversation:\n";
            
            // Add conversation history
            for (const msg of this.conversationHistory.slice(-10)) { // Last 10 messages
                if (msg.role === 'user') {
                    prompt += `Human: ${msg.content}\n`;
                } else {
                    prompt += `Assistant: ${msg.content}\n`;
                }
            }
            
            prompt += "Assistant:";
            
            // Create a timeout promise
            const timeoutPromise = new Promise((_, reject) => {
                setTimeout(() => {
                    reject(new Error(`Request timed out`));
                }, Config.API_TIMEOUT);
            });
            
            // Race between API call and timeout
            const result = await Promise.race([
                this.model.generateContent(prompt),
                timeoutPromise
            ]);
            
            const response = await result.response;
            const text = response.text();
            
            // Add assistant response to history
            this.conversationHistory.push({
                role: 'assistant',
                content: text
            });
            
            return text;
            
        } catch (error) {
            if (error.message.includes('timed out')) {
                return "Sorry, the request timed out. Please try again.";
            } else if (error.message.includes('PERMISSION_DENIED')) {
                return "Sorry, there's an issue with the API key.";
            } else if (error.message.includes('QUOTA_EXCEEDED')) {
                return "Sorry, the API quota has been exceeded. Please try again later.";
            } else if (error.message.includes('RATE_LIMIT_EXCEEDED')) {
                return "Sorry, too many requests. Please wait a moment and try again.";
            }
            
            return "Sorry, I encountered an error. Please try again.";
        }
    }
    
    clearHistory() {
        this.conversationHistory = [];
    }
    
    getHistory() {
        return this.conversationHistory;
    }
}

module.exports = SimpleChatbot;
