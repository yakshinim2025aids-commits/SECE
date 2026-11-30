
const express=require('express')
const connectDB=require('./config/db')
const helmet=require('helmet')
const app=express()
const errorHandler=require('./middleware/errorMiddleware')
require('dotenv').config()
const mongoose=require('mongoose')

app.use(helmet())
connectDB()

app.use(express.json())  //accessing data from req it will convert raw data into json format

// Display request details and response headers in VS Code terminal
app.use((req,res,next)=>{
    console.log("================================")
    console.log("Method:",req.method)
    console.log("URL:",req.url)
    console.log("Request Body:",req.body)
    console.log("Response Headers:",res.getHeaders())
    console.log("================================")
    next()
})

app.use('/tasks',require('./routes/taskRoutes'))

app.get('/',(req,res)=>{
    res.send("Get api working")
})

app.get('/api',(req,res)=>{
    res.send("Get api working")
})

app.use(errorHandler)

app.listen(3000,()=>{
    console.log('server running on 3000')
})
