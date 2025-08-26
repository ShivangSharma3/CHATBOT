const readline = require('readline');
const SimpleChatbot = require('./simple-chatbot');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {
    console.log("🤖 Gemini Chatbot");
    console.log("Type 'quit' to exit, 'clear' to clear history\n");
    
    let bot;
    try {
        bot = new SimpleChatbot();
        bot.addSystemMessage("You are a helpful AI assistant. Be concise and friendly in your responses.");
        
    } catch (error) {
        console.error("❌ Failed to initialize chatbot:", error.message);
        rl.close();
        return;
    }
    
    const askQuestion = () => {
        rl.question("You: ", async (input) => {
            const userInput = input.trim();
            
            if (userInput.toLowerCase() === 'quit' || userInput.toLowerCase() === 'exit') {
                console.log("👋 Goodbye!");
                rl.close();
                return;
            }
            
            if (userInput.toLowerCase() === 'clear') {
                bot.clearHistory();
                bot.addSystemMessage("You are a helpful AI assistant. Be concise and friendly in your responses.");
                console.log("✅ Chat history cleared!\n");
                askQuestion();
                return;
            }
            
            if (!userInput) {
                askQuestion();
                return;
            }
            
            try {
                const response = await bot.chat(userInput);
                console.log(`\n🤖: ${response}\n`);
                
            } catch (error) {
                console.log(`❌ Error: ${error.message}\n`);
            }
            
            askQuestion();
        });
    };
    
    askQuestion();
}

process.on('uncaughtException', (error) => {
    console.error("❌ Unexpected error:", error.message);
    process.exit(1);
});

process.on('unhandledRejection', (reason) => {
    console.error("❌ Unhandled promise rejection:", reason);
});

main().catch((error) => {
    console.error("❌ Failed to start CLI:", error.message);
});
