const express = require('express');
const connectDB = require('./config/db');
const helmet=require('helmet')
const app = express();
const cors=require('cors')
const cookieParser=require('cookie-parser')
const errorHandler=require('./middleware/errorMiddleware');

require('dotenv').config();

app.use(helmet())
connectDB();
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:5174',
        'http://127.0.0.1:5174'
    ],
    credentials: true
}))

app.use(cookieParser())

app.use(express.json());//accessing data from req it will convert raw data into json format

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

app.use(errorHandler);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});