import { Link, NavLink } from "react-router-dom"

const Navbar = () => {
  const links = [
    { to: '/', label: 'Home', end: true },
    { to: '/task', label: 'Tasks' },
    { to: '/ai', label: 'AI Assistant' },
    { to: '/about', label: 'About' },
    { to: '/service', label: 'Services' },
    { to: '/contact', label: 'Contact' },
    { to: '/products', label: 'Products' },
    { to: '/chat', label: 'Chat' },
  ]

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link to="/" className="text-xl font-extrabold tracking-tight text-violet-800">
          Taskflow
        </Link>
        <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
          {links.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `rounded-md px-3 py-2 text-sm font-medium transition ${
                isActive ? 'bg-violet-50 text-violet-800' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {label}
            </NavLink>
          ))}
          <NavLink to="/login" className="ml-1 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900">Login</NavLink>
          <NavLink to="/register" className="rounded-md bg-violet-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-800">Get started</NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
