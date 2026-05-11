import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Find Donors', to: '/find-donors' },
  { label: 'Emergency', to: '/emergency' },
  { label: 'Register', to: '/register' },
  { label: 'Map', to: '/map' },
  { label: 'Blood Demand', to: '/blood-demand' },
  { label: 'Dashboard', to: '/dashboard' },
]

export default function Navbar() {

  const location = useLocation()

  const userRole = localStorage.getItem('userRole')

  const filteredLinks = navLinks.filter((link) => {

    if (link.label === 'Blood Demand') {
      return userRole === 'Admin'
    }

    return true
  })

  return (

    <header className="bg-white shadow-md sticky top-0 z-50">

      <nav className="flex justify-between items-center px-8 py-4 max-w-full mx-auto">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-black tracking-tighter text-red-900 no-underline flex items-center gap-2"
        >

          <span className="material-symbols-outlined text-red-700">
            bloodtype
          </span>

          BloodLink

        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 font-bold">

          {filteredLinks.map((link) => (

            <Link
              key={link.to}
              to={link.to}
              className={`transition-all duration-200 hover:text-red-700

              ${
                location.pathname === link.to
                  ? 'text-red-900 border-b-2 border-red-900 pb-1'
                  : 'text-gray-700'
              }
              `}
            >
              {link.label}
            </Link>

          ))}

        </div>

        {/* Right Icons */}
        <div className="flex items-center space-x-4">

          {/* Notification */}
          <button className="p-2 text-gray-600 hover:text-red-700 transition-colors">

            <span className="material-symbols-outlined">
              notifications
            </span>

          </button>

          {/* Login/Profile */}
          <Link
            to="/login"
            className="p-2 text-gray-600 hover:text-red-700 transition-colors"
          >

            <span className="material-symbols-outlined text-3xl">
              account_circle
            </span>

          </Link>

        </div>

      </nav>

    </header>

  )
}