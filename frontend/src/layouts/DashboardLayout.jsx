import {
  Outlet,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  FaHome,
  FaUser,
  FaShoppingCart,
  FaUserShield,
  FaSignOutAlt,
} from "react-icons/fa";

const DashboardLayout = () => {
  const navigate = useNavigate();

  const location = useLocation();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const logoutHandler = () => {
    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className="w-72 bg-gradient-to-b from-green-700 to-green-900 text-white shadow-2xl flex flex-col">
        {/* Logo */}
        <div className="p-8 border-b border-green-600">
          <h1 className="text-3xl font-extrabold tracking-wide">
            AgriConnect
          </h1>

          <p className="text-sm text-green-200 mt-2">
            Contract Farming System
          </p>
        </div>

        {/* User Info */}
        <div className="p-6 border-b border-green-600">
          <p className="text-green-200 text-sm">
            Logged in as
          </p>

          <h2 className="text-xl font-bold capitalize mt-1">
            {user?.role}
          </h2>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-6 space-y-4">

          {user?.role === "farmer" && (
            <Link
              to="/farmer"
              className={`flex items-center gap-3 p-4 rounded-xl transition ${
                location.pathname === "/farmer"
                  ? "bg-green-500"
                  : "hover:bg-green-800"
              }`}
            >
              <FaUser />

              Farmer Dashboard
            </Link>
          )}

          {user?.role === "buyer" && (
            <Link
              to="/buyer"
              className={`flex items-center gap-3 p-4 rounded-xl transition ${
                location.pathname === "/buyer"
                  ? "bg-green-500"
                  : "hover:bg-green-800"
              }`}
            >
              <FaShoppingCart />

              Buyer Dashboard
            </Link>
          )}

          {user?.role === "admin" && (
            <Link
              to="/admin"
              className={`flex items-center gap-3 p-4 rounded-xl transition ${
                location.pathname === "/admin"
                  ? "bg-green-500"
                  : "hover:bg-green-800"
              }`}
            >
              <FaUserShield />

              Admin Dashboard
            </Link>
          )}
        </nav>

        {/* Logout */}
        <div className="p-6">
          <button
            onClick={logoutHandler}
            className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 transition p-4 rounded-xl font-semibold"
          >
            <FaSignOutAlt />

            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;