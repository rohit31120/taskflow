import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FiLogOut, FiCheckSquare } from "react-icons/fi";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link
        to="/"
        className="flex items-center gap-2 text-xl font-bold text-blue-600"
      >
        <FiCheckSquare size={22} />
        TaskFlow
      </Link>

      {/* Links */}
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <span className="text-gray-600 text-sm">Hi, {user.name} 👋</span>
            <Link
              to="/dashboard"
              className="text-gray-600 hover:text-blue-600 text-sm font-medium"
            >
              Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 bg-red-50 text-red-500 px-3 py-1.5 rounded-lg text-sm hover:bg-red-100 transition"
            >
              <FiLogOut size={14} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/"
              className="text-gray-600 hover:text-blue-600 text-sm font-medium"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700 transition"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
