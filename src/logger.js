const fs = require('fs');
const path = require('path');

class Logger {
    constructor() {
        this.logDir = path.join(__dirname, '../logs');
        this.ensureLogDir();
    }
    
    ensureLogDir() {
        if (!fs.existsSync(this.logDir)) {
            fs.mkdirSync(this.logDir, { recursive: true });
        }
    }
    
    getTimestamp() {
        return new Date().toISOString();
    }
    
    formatMessage(level, message, data = null) {
        const timestamp = this.getTimestamp();
        let logMessage = `[${timestamp}] [${level.toUpperCase()}] ${message}`;
        
        if (data) {
            logMessage += `\nData: ${JSON.stringify(data, null, 2)}`;
        }
        
        return logMessage;
    }
    
    info(message, data = null) {
        const logMessage = this.formatMessage('info', message, data);
        console.log(`ℹ️  ${logMessage}`);
        this.writeToFile('app.log', logMessage);
    }
    
    error(message, error = null, data = null) {
        const errorData = error ? {
            message: error.message,
            stack: error.stack,
            ...data
        } : data;
        
        const logMessage = this.formatMessage('error', message, errorData);
        console.error(`❌ ${logMessage}`);
        this.writeToFile('error.log', logMessage);
    }
    
    debug(message, data = null) {
        const logMessage = this.formatMessage('debug', message, data);
        console.log(`🐛 ${logMessage}`);
        this.writeToFile('debug.log', logMessage);
    }
    
    success(message, data = null) {
        const logMessage = this.formatMessage('success', message, data);
        console.log(`✅ ${logMessage}`);
        this.writeToFile('app.log', logMessage);
    }
    
    writeToFile(filename, message) {
        try {
            const logFile = path.join(this.logDir, filename);
            fs.appendFileSync(logFile, message + '\n');
        } catch (err) {
            console.error('Failed to write log to file:', err.message);
        }
    }
}

module.exports = new Logger();
