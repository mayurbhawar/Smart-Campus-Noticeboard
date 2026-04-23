import { Link } from 'react-router-dom'

export default function Navbar({ token, onLogout }) {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold">Smart Campus Noticeboard</Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/" className="hover:bg-blue-700 px-3 py-2 rounded">Home</Link>
            {token ? (
              <>
                <Link to="/dashboard" className="hover:bg-blue-700 px-3 py-2 rounded">Dashboard</Link>
                <button onClick={onLogout} className="bg-red-500 hover:bg-red-600 px-3 py-2 rounded">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:bg-blue-700 px-3 py-2 rounded">Login</Link>
                <Link to="/register" className="bg-white text-blue-600 hover:bg-gray-100 px-3 py-2 rounded">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}