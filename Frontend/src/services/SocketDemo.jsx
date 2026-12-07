import {useEffect} from 'react'
import {Button} from "../components/ui/button"
import socket from "../socket"

const SocketDemo = () => {
    const sendMessage=()=>{
        socket.emit('send_message',"hello server from client")
    }
    useEffect(()=>{
        socket.connect()
        socket.on('welcome',(msg)=>{
            console.log(msg);
        })
    })
    useEffect(()=>{
        const handleConnect = () => {
            console.log("Connected to server");
            console.log("Socket Id:",socket.id);
        }
        const handleDisconnect = () => {
            console.log("Disconnected from server");
        }

        socket.on("connect", handleConnect)
        socket.on("disconnect", handleDisconnect)
        socket.connect()
        return ()=>{
            socket.off("connect", handleConnect)
            socket.off("disconnect", handleDisconnect)
            socket.disconnect()
        }
    },[])
  return (
    <div>
      <h1>Socket Demo</h1>
      <Button onClick={sendMessage}> send Message</Button>
    </div>
  )
}

export default SocketDemo
