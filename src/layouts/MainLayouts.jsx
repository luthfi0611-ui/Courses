import { Link, Outlet } from "react-router"

export default function MainLayouts() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-100">
      
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">
            🚀 Kursus Online
          </h1>
          <div className="space-x-6 font-medium">
            <Link to="/" className="hover:text-indigo-600 transition">Home</Link>
            <Link to="/courses" className="hover:text-indigo-600 transition">Courses</Link>
            <Link to="/about" className="hover:text-indigo-600 transition">About</Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-10">
        <Outlet />
      </div>

    </div>
  )
}