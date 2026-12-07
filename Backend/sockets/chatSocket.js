const jwt = require('jsonwebtoken')
const { parseCookie } = require('cookie')
const mongoose = require('mongoose')
const Message = require('../models/Message')
const User = require('../models/User')

const initializeChatSocket = (io) => {
    io.use((socket, next) => {
        try {
            const cookieHeader = socket.request.headers.cookie || "";
            const cookies = parseCookie(cookieHeader)
            const token = cookies.token

            if (!token) {
                return next(new Error("Auth required"))
            }

            let decoded
            try {
                decoded = jwt.verify(token, process.env.JWT_SECRET)
            } catch (error) {
                console.error('Socket authentication failed:', error.name)
                const message = error.name === 'TokenExpiredError'
                    ? 'Session expired. Please sign in again.'
                    : 'Invalid token. Please sign in again.'
                return next(new Error(message))
            }

            if (!decoded.id) {
                return next(new Error('Invalid token payload. Please sign in again.'))
            }

            socket.userId = decoded.id;
            next()

        } catch (error) {
            next(error)
        }
    })

    io.on("connection", (socket) => {
        socket.join(`user:${socket.userId}`)

        socket.on('chat_message', async (data, cb) => {
            try {
                const { receiverId, content } = data

                const receiverExists = await User.exists({
                    _id: receiverId
                })

                const message = await Message.create({
                    sender: socket.userId,
                    receiver: receiverId,
                    content: content.trim()
                })

                io.to(`user:${receiverId}`).emit(
                    "receive_msg", message
                )

                cb?.({ success: true, message })

            } catch (error) {
                console.log(error)
            }
        })

        socket.on("disconnect", () => {
            console.log("user disconnected");
        })
    })
}

module.exports = initializeChatSocket