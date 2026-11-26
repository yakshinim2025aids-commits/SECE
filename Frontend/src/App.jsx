
import Students from './components/Students'
import { Button } from '@/components/ui/button'
import Count from './hooks/Count.jsx'
import Register from './hooks/Register'
import Users from './hooks/Users'
const App = () => {

  let name = "Yakshini"
  return (
    <>
    

    <Register/>
    <Count/>
    <Button variant="secondary"> secondary </Button>
    <Button variant="outline"> Outline </Button>
    <Button variant="destructive"> destructive </Button>
    <Button variant="ghost"> Ghost</Button>
    

    <Users/>
    <div> App</div>

    <h3> Hello This is  {name}</h3>

    <Students name="user" age={20}/>

    <h2> Heading</h2>
    </>
  )
}

export default App
