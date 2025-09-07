const debug = require("debug");
const log = debug("app:morgan-middleware");
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');

// Function to get the log file path based on the current date
function getLogFilePath() {
    const today = new Date();
    const dateString = today.toISOString().split('T')[0]; // Format: YYYY-MM-DD
    const logDir = path.join(__dirname, '../logs');
    
    // Ensure the directory exists
    if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir, { recursive: true });
    }
    
    return path.join(logDir, `${dateString}.log`);
}

// Function to create a write stream for today's log file
function getLogStream() {
    const logFilePath = getLogFilePath();
    return fs.createWriteStream(logFilePath, { flags: 'a' }); // Append mode
}

// Custom Morgan tokens
morgan.token('userUId', (req, res) => (res.locals.jwt ? res.locals.jwt.user_uid : 'guest'));
morgan.token('userFullname', (req, res) => (res.locals.jwt ? res.locals.jwt.fullname : 'guest'));

// Define the log format
const customLoggerFormat = '[:date[clf]] ":method :url" :status :res[content-length] userUId=:userUId userName=:userFullname';

// Morgan middleware with a dynamic stream
const morganMiddleware = morgan(customLoggerFormat, {
    stream: {
        write: (message) => {
            const logStream = getLogStream(); // Get stream for the current date
            logStream.write(message);
        },
    },
});

module.exports = morganMiddleware;
