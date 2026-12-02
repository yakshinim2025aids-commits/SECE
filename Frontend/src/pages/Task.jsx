import TaskForm from "@/components/TaskForm"
import TaskList from "@/components/TaskList"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import API from "@/services/api"
import { useEffect, useState } from "react"

const Task = () => {
    const [tasks,setTasks]=useState([])
    const [feedback,setFeedback]=useState({type:'',text:''})
    const [saving,setSaving]=useState(false)
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
    })
    const [editing,setEditing]=useState(false)
    const [editId,setEditId]=useState(null)
    const fetchTasks=async()=>{
        const response = await API.get('/tasks/getTask')
        setTasks(response.data.data || [])
    }
    useEffect(()=>{
        let isMounted = true
        API.get('/tasks/getTask')
            .then((response) => {
                if (isMounted) {
                    setTasks(response.data.data || [])
                }
            })
            .catch((error) => {
                if (isMounted) {
                    setFeedback({
                        type:'error',
                        text:error.response?.data?.msg || 'Unable to load tasks. Please sign in again.'
                    })
                }
            })
        return () => {
            isMounted = false
        }
    },[])
    //creating and updating 
    const handleSubmit=async(e)=>{
        e.preventDefault()
        setSaving(true)
        setFeedback({type:'',text:''})
        try {
            if(editing){
                await API.put(`/tasks/update/${editId}`,formData)
            }
            else{
                await API.post('/tasks/create',formData)
            }
            resetForm()
            setFeedback({
                type:'success',
                text:editing ? 'Task updated successfully.' : 'Task created successfully.'
            })
            try {
                await fetchTasks()
            } catch {
                setFeedback({
                    type:'error',
                    text:'Task was saved, but the task list could not be refreshed.'
                })
            }
        } catch (error) {
            setFeedback({
                type:'error',
                text:error.response?.data?.msg || 'Unable to save the task. Please sign in again and retry.'
            })
        } finally {
            setSaving(false)
        }
    }
    const resetForm=()=>{
        setFormData({
          title: '',
          description: '',
          status: 'pending',
          priority: 'medium',
        })
        setEditId(null)
        setEditing(false)
    }
    const handleEdit=(task)=>{
        setFormData({
            title:task.title,
            description:task.description,
            status:task.status,
            priority:task.priority
        })
        setEditId(task._id)
        setEditing(true)
    }
    const handleDelete=async(id)=>{
        setFeedback({type:'',text:''})
        try {
            await API.delete(`/tasks/delete/${id}`)
            await fetchTasks()
            setFeedback({type:'success',text:'Task deleted successfully.'})
        } catch (error) {
            setFeedback({
                type:'error',
                text:error.response?.data?.msg || 'Unable to delete the task.'
            })
        }
    }
  return (
    <div className="bg-gray-100 p-6">
        <h1 className="text-3xl font-bold">Task management</h1>
        <p className="text-gray-200 mt-2">Manage daily Task</p>
    {feedback.text && (
        <p
            className={feedback.type === 'error' ? 'my-3 text-red-600' : 'my-3 text-green-700'}
            role={feedback.type === 'error' ? 'alert' : 'status'}
        >
            {feedback.text}
        </p>
    )}
        <Card>
            <CardHeader>
                <CardTitle>
                    {editing ? "Edit Task" :"Create Task"}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <TaskForm formData={formData} setFormData={setFormData} onSubmit={handleSubmit} editing={editing} saving={saving}/>
                {editing && <Button type="button" variant="outline" onClick={resetForm}>Cancel editing</Button>}
            </CardContent>
        </Card>
        <div className="text-xl font-bold">
            <h2>All Task:{tasks.length}</h2>
            <TaskList tasks={tasks} onEdit={handleEdit} onDelete={handleDelete}/>
        </div>
    </div>
  )
}
export default Task