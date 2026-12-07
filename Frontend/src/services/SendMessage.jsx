import React, { useEffect } from 'react'
import { useState } from 'react'
import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import { io } from 'socket.io-client'

const socket = io('http://localhost:3000', {
    autoConnect: false
})

const SendMessage = () => {
    const [message,setMessage]=useState("")
    const [messages,setMessages]=useState([])

    useEffect(()=>{
         const handleMessage=(data)=>{
            setMessages((prev)=>[...prev,data])
         }
         socket.on('receive_message',handleMessage)
         socket.connect()
         return ()=>{
            socket.off("receive_message",handleMessage)
            socket.disconnect()

         }
    },[])

    const sendMessage=()=>{
        if(!message.trim()) return;
        socket.emit('send_messages',message)
        setMessage("")
    }

  return (
    <div>
      <h1> Socket Message done</h1>
      <Input value={message} onChange={(e)=>setMessage(e.
        target.value)} placeholder="Enter msg"/>
        <Button onClick={sendMessage}>Send message</Button>

       <div className="mt-5">
        {messages.map((msg,index)=>(
            <div key={index}>
                {msg}
            </div>
        ))}
       </div>

    </div>
  )
}

export default SendMessage