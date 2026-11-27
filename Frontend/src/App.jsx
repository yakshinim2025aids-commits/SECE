import Students from './components/Students'
import { Button } from './components/ui/button'

import Count from './hooks/Count'
import Register from './hooks/Register'
import Users from './hooks/Users'

import { Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Navbar from './components/Navbar'

const App = () => {

    let name = 'Yakshini'
    let age = 18

    return (
        <>
            <Navbar />
            <Routes>  
                <Route path="/" Component={Home}/>
                <Route path="/about" Component={About}/>
                <Route path="/service" Component={Service}/>
                <Route path="/contact" Component={Contact}/>
                <Route path="/products" Component={Products}/>
                <Route path="/productDetails/:id" Component={ProductDetails}/>

             </Routes>

            <Users />

            <Register />

            <div className="flex flex-col items-center gap-4 p-4">

                <Button variant="default">
                    Default
                </Button>

                <Button variant="destructive">
                    Delete
                </Button>

                <Button variant="outline">
                    Outline
                </Button>

                <Button variant="secondary">
                    Secondary
                </Button>

                <Button variant="ghost">
                    Ghost
                </Button>

                <Count />

                <h1>This is {name}</h1>

                <p>Age: {age}</p>

                <Students name={name} age={age} />

                <Button>
                    Click Me
                </Button>

            </div>

        </>
    )
}

export default App