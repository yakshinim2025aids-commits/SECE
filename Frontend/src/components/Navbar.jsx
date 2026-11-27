import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <>
            <nav>
            <div>
                
                 <Link to='/'>Home</Link>
                 <Link to='/about'>About</Link>
                 <Link to='/service'>Service</Link>
                 <Link to='/contact'>Home</Link> 
                 <Link to='/products'>Products</Link>
         </div>
         </nav>
    </>
  )
}

export default Navbar
