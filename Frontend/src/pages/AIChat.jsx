import { useState } from 'react'
import {Textarea} from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import API from '@/services/api'
const AIChat = () => {
    const [prompt,setPrompt]=useState("")
    const [answer,setAnswer]=useState("")
    const [loading,setLoading]=useState(false)
    
    const handleSubmit=async(e)=>{
        e.preventDefault()
        if(!prompt.trim() || loading) return;
        setLoading(true)
    try{
        setAnswer("")
       const response=await API.post("/ai/ask",{prompt})
       setAnswer(response.data.answer)

    }catch(error){
          setAnswer(error.response?.status === 429
            ? "AI request limit reached (5 requests per minute). Please wait up to 60 seconds before trying again."
            : error.response?.data?.message || "Something went wrong")
        }finally{
          setLoading(false)
        }
    }
  return (
    <div>
         <h1>AI assistant</h1>
         <form onSubmit={handleSubmit}>
            <Textarea rows={4} value={prompt} onChange={(e) => setPrompt(e.target.value)}/>
                <Button type="submit" disabled={loading}>{loading ? "Thinking..." : "Ask AI"}</Button>
        </form>
        {answer && (
            <>
            <h1>AI response:</h1>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{answer}</ReactMarkdown>
            </>

        )}
    </div>
  )
}

export default AIChat
