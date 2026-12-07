const express = require('express');
const connectDB = require('./config/db');
const helmet = require('helmet');
const app = express();
const cors = require('cors');
const cookieParser = require('cookie-parser');
const errorHandler = require('./middleware/errorMiddleware');
const http = require('http');
const { Server } = require('socket.io');

require('dotenv').config();

const frontendOrigins = [
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:5174',
    'http://127.0.0.1:5174'
];

app.use(helmet());

connectDB();

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: frontendOrigins,
        credentials: true
    },
});

io.on("connection", (socket) => {
    console.log("user connected");
    console.log("socket Id:", socket.id);

    socket.on("disconnect", () => {
        console.log("user disconnected");
    })
})

io.on("connection", (socket) => {
    socket.on('send_message', (message) => {
        console.log('Message received:', message)
    })
})

io.on("connection", (socket) => {
    socket.emit('welcome', "greeting from client from server")
})

io.on("connection", (socket) => {
    socket.on('send_messages', (message) => {
        io.emit('receive_message', message)
    })
})

//CORS configuration
app.use(cors({
    origin: frontendOrigins,
    credentials: true
}));

app.use(cookieParser());

app.use(express.json()); // accessing data from req it will convert raw data into json format

app.use('/auth', require('./routes/authRoutes'));

app.use('/tasks', require('./routes/taskRoutes'));

app.use('/api', require('./routes/uploadroutes'));

app.use('/ai', require('./routes/aiRoutes'));

app.get('/', (req, res) => {
    res.send("Get API working");
});

app.get('/api', (req, res) => {
    console.log(res.getHeaders());
    res.send("Get API working");
});

require('./sockets/chatSocket')(io)

//Error Handler should be last
app.use(errorHandler);

server.listen(3000, () => {
    console.log('Server running on port 3000');
});

module.exports=app