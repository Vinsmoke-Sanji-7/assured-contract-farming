import { Link } from "react-router-dom";

import { FaLeaf, FaSignInAlt, FaUserPlus, FaUserShield } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="bg-green-100 p-3 rounded-2xl text-green-700 text-2xl">
            <FaLeaf />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-green-800">
              AgriConnect
            </h1>

            <p className="text-xs text-gray-500">Smart Contract Farming</p>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-5">
          <Link
            to="/"
            className="text-gray-700 hover:text-green-700 font-medium transition"
          >
            Home
          </Link>

          <Link
            to="/about"
            className="text-gray-700 hover:text-green-700 font-medium transition"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="text-gray-700 hover:text-green-700 font-medium transition"
          >
            Contact
          </Link>

          <Link
            to="/marketplace"
            className="text-gray-700 hover:text-green-700 font-medium transition"
          >
            Marketplace
          </Link>

          <Link
            to="/login"
            className="flex items-center gap-2 bg-green-700 hover:bg-green-800 transition text-white px-5 py-2 rounded-xl font-semibold shadow"
          >
            <FaSignInAlt />
            Login
          </Link>

          <Link
            to="/register"
            className="flex items-center gap-2 border border-green-700 text-green-700 hover:bg-green-50 transition px-5 py-2 rounded-xl font-semibold"
          >
            <FaUserPlus />
            Register
          </Link>

          <Link
            to="/admin"
            className="flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold transition"
          >
            <FaUserShield />
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
