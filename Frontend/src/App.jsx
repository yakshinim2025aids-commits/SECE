import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Chat from './components/ui/Chat'
import LoginPage from './components/ui/LoginPage'
import RegisterPage from './components/ui/Register'
import About from './pages/About'
import AIChat from './pages/AIChat'
import Contact from './pages/Contact'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Products from './pages/Products'
import Service from './pages/Service'
import Task from './pages/Task'

const App = () => {
    const { pathname } = useLocation()
    const isAuthPage = pathname === '/login' || pathname === '/register'

    return (
        <div className="min-h-screen bg-white">
            {!isAuthPage && <Navbar />}
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/service" element={<Service />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/task" element={<Task />} />
                <Route path="/chat" element={<Chat />} />
                <Route path="/products" element={<Products />} />
                <Route path="/productDetails/:id" element={<ProductDetails />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/ai" element={<AIChat />} />
            </Routes>
        </div>
    )
}

export default App