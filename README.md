# 🤖 Gemini AI Chatbot

A fast and reliable chatbot built with **Google's Gemini 1.5 Flash** (free tier) using Node.js and the direct Google AI SDK.

![Chatbot Demo](https://img.shields.io/badge/Status-Working%20✅-brightgreen)
![Node.js](https://img.shields.io/badge/Node.js-16%2B-green)
![License](https://img.shields.io/badge/License-MIT-blue)

![GitHub](https://img.shields.io/badge/GitHub-ShivangSharma3%2FCHATBOT-blue?logo=github)

## ✨ Features

- 🚀 **Lightning Fast** - Direct Google AI SDK integration (~2 second responses)
- 💬 **Conversation Memory** - Maintains context throughout the chat
- 🌐 **Dual Interface** - Both CLI and web-based chat
- 🔄 **Smart History Management** - Automatically manages token limits
- ⚡ **Real-time Responses** - Streaming-like experience
- 🛡️ **Error Handling** - Graceful handling of API limits and errors
- 📝 **Clean Logging** - Optional detailed logging for debugging
- 🆓 **100% Free** - Uses Gemini's free tier model

## 🚀 Quick Start

### Prerequisites
- Node.js 16 or higher
- Google AI Studio API key ([Get one here](https://makersuite.google.com/app/apikey))

### Installation

```bash
# Clone the repository
git clone https://github.com/ShivangSharma3/CHATBOT.git
cd CHATBOT

# Install dependencies
npm install

# Create your .env file with your API key
cp .env.example .env
# Edit .env and add your GOOGLE_API_KEY
```

### Usage

#### 💻 Command Line Interface
```bash
npm run cli
```

#### 🌐 Web Interface
```bash
npm start
# Open http://localhost:3000 in your browser
```

#### 🧪 Test API Connection
```bash
npm run test-api
```

## 📁 Project Structure

```
chatbot/
├── 📂 src/
│   ├── 🤖 simple-chatbot.js    # Core chatbot logic (Direct Google AI)
│   ├── 🖥️  cli.js              # Clean command-line interface
│   ├── 🌐 app.js               # Express web server
│   ├── ⚙️  config.js           # Configuration management
│   ├── 📊 logger.js            # Logging utilities
│   └── 🔧 api-test.js          # API connectivity tester
├── 📂 public/
│   └── 🎨 index.html           # Beautiful web interface
├── 📂 logs/                    # Application logs (auto-created)
├── 📦 package.json             # Dependencies and scripts
├── 🔐 .env                     # Environment variables (API key)
├── 🚫 .gitignore              # Git ignore rules
└── 📖 README.md               # This file
```

## 🎯 Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start web server on http://localhost:3000 |
| `npm run cli` | Launch command-line interface |
| `npm run test-api` | Test API connectivity and find working models |
| `npm run dev` | Development mode with auto-reload |

## 💡 Usage Examples

### CLI Chat
```bash
🤖 Gemini Chatbot
Type 'quit' to exit, 'clear' to clear history

You: What is artificial intelligence?

🤖: Artificial intelligence (AI) is technology that enables machines to simulate human intelligence, including learning, reasoning, and problem-solving.

You: Give me an example

🤖: A great example is virtual assistants like Siri or Alexa that can understand your voice, answer questions, and perform tasks like setting reminders or playing music.

You: clear
✅ Chat history cleared!

You: quit
👋 Goodbye!
```

### Web Interface
- Beautiful, responsive design
- Real-time typing indicators
- Conversation history
- One-click history clearing
- Mobile-friendly interface

## ⚙️ Configuration

### Environment Variables
```bash
GOOGLE_API_KEY=your_gemini_api_key_here
PORT=3000                    # Web server port (optional)
```

### Model Settings
- **Model**: `gemini-1.5-flash` (Free tier, fast responses)
- **Timeout**: 15 seconds
- **History Limit**: 20 messages (auto-managed)
- **Token Management**: Automatic truncation

## 🔧 Customization

### Change System Personality
```javascript
// In src/simple-chatbot.js or src/cli.js
bot.addSystemMessage("You are a helpful coding assistant. Provide code examples when possible.");
```

### Adjust Response Style
```javascript
// In src/config.js
static MODEL_NAME = "gemini-1.5-flash";  // Fast responses
// or
static MODEL_NAME = "gemini-1.5-pro";    // More detailed responses
```

## 🛡️ Error Handling

The chatbot gracefully handles:
- ⏱️ **API Timeouts** - Automatic retry suggestions
- 🔑 **Invalid API Keys** - Clear error messages
- 📊 **Rate Limits** - Informative wait instructions
- 🌐 **Network Issues** - Connection problem detection
- 💾 **Memory Limits** - Automatic conversation trimming

## 🎨 Web Interface Features

- **Modern Design** - Clean, professional interface
- **Dark/Light Theme** - Adapts to system preferences
- **Responsive Layout** - Works on desktop, tablet, and mobile
- **Real-time Chat** - Instant message display
- **Loading States** - Visual feedback during processing
- **Error Messages** - User-friendly error handling

## 🚀 Performance

- **Response Time**: ~2 seconds average
- **Memory Usage**: Low (automatic history management)
- **API Efficiency**: Optimized prompt construction
- **Concurrent Users**: Supports multiple simultaneous chats

## 🔒 Security

- ✅ **API Key Protection** - Secured in environment variables
- ✅ **Input Validation** - Prevents malicious requests
- ✅ **Error Sanitization** - No sensitive data in error messages
- ✅ **CORS Configuration** - Controlled cross-origin requests

## 📈 Free Tier Limits

**Gemini 1.5 Flash (Free)**:
- 15 requests per minute
- 1 million tokens per day
- 1,000 requests per day

**Tips for staying within limits**:
- Use conversation clearing (`clear` command)
- Keep messages reasonably short
- Avoid rapid-fire requests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google AI** - For providing the amazing Gemini API
- **Node.js Community** - For the excellent ecosystem
- **Open Source Contributors** - For inspiration and tools

## 📞 Support

If you encounter any issues:

1. **Check the logs** - Look in the `logs/` directory
2. **Test API connection** - Run `npm run test-api`
3. **Verify API key** - Ensure it's valid and has Gemini access
4. **Check rate limits** - Wait a minute and try again

## 🚀 Deploy to GitHub

Ready to push your chatbot to GitHub? Follow these steps:

### First-time setup:
```bash
# Make sure you're in the chatbot directory
cd /Users/shivangsharma/chatbot

# Initialize git repository (if not already done)
git init

# Add the remote repository
git remote add origin https://github.com/ShivangSharma3/CHATBOT.git

# Create .env.example file for others
echo "GOOGLE_API_KEY=your_google_api_key_here
PORT=3000" > .env.example

# Stage all files
git add .

# Create your first commit
git commit -m "🚀 Initial commit: Working Gemini AI Chatbot

Features:
- ✅ CLI interface with clean output
- ✅ Web interface with beautiful UI
- ✅ Direct Google AI SDK integration
- ✅ Conversation memory and history
- ✅ Error handling and timeouts
- ✅ Free tier Gemini 1.5 Flash model"

# Push to GitHub
git push -u origin main
```

### For future updates:
```bash
# Add your changes
git add .

# Commit with a descriptive message
git commit -m "✨ Add new feature or 🐛 Fix bug description"

# Push to GitHub
git push origin main
```

### Quick push command:
```bash
# One-liner for quick updates
git add . && git commit -m "📝 Update: $(date)" && git push origin main
```

## 🔗 Repository Links

- **Live Repository**: [https://github.com/ShivangSharma3/CHATBOT](https://github.com/ShivangSharma3/CHATBOT)
- **Clone URL**: `https://github.com/ShivangSharma3/CHATBOT.git`
- **Issues**: [Report bugs or request features](https://github.com/ShivangSharma3/CHATBOT/issues)

## 🎯 What's Next?

After pushing to GitHub, you can:

1. **Share your chatbot** - Send the GitHub link to others
2. **Deploy online** - Use services like Vercel, Netlify, or Heroku
3. **Add features** - File uploads, voice chat, or custom personalities
4. **Get contributors** - Let others help improve your chatbot

---

**Made with ❤️ and ☕ by Shivang Sharma**

**🌟 Star the repo if you found it helpful!**

*Happy chatting! 🤖✨*
