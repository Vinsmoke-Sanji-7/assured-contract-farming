import { useState } from "react";

import { useNavigate, Link } from "react-router-dom";

import axios from "axios";

import toast from "react-hot-toast";

import {
  FaEnvelope,
  FaLock,
  FaLeaf,
} from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        formData
      );

      // Save Token
      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      toast.success("Login Successful");

      const role = response.data.user.role;

      if (role === "farmer") {
        navigate("/farmer");
      } else if (role === "buyer") {
        navigate("/buyer");
      } else {
        navigate("/admin");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 flex items-center justify-center px-6">
      <div className="bg-white shadow-2xl rounded-3xl overflow-hidden max-w-5xl w-full grid grid-cols-1 md:grid-cols-2">
        {/* Left Side */}
        <div className="bg-gradient-to-br from-green-700 to-green-900 text-white p-12 flex flex-col justify-center">
          <div className="text-6xl mb-6">
            <FaLeaf />
          </div>

          <h1 className="text-5xl font-extrabold leading-tight">
            Welcome Back
          </h1>

          <p className="mt-6 text-lg text-green-100 leading-relaxed">
            Access your smart farming dashboard,
            manage contracts, monitor analytics,
            and connect with buyers and farmers
            digitally.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-12">
          <h2 className="text-4xl font-bold text-green-800 mb-3">
            Login
          </h2>

          <p className="text-gray-500 mb-8">
            Sign in to continue to AgriConnect
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Email */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-gray-300 rounded-2xl px-4">
                <FaEnvelope className="text-gray-400" />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email"
                  className="w-full p-4 outline-none rounded-2xl"
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Password
              </label>

              <div className="flex items-center border border-gray-300 rounded-2xl px-4">
                <FaLock className="text-gray-400" />

                <input
                  type="password"
                  name="password"
                  placeholder="Enter Password"
                  className="w-full p-4 outline-none rounded-2xl"
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-green-700 hover:bg-green-800 transition text-white py-4 rounded-2xl font-bold text-lg shadow-lg"
            >
              Login
            </button>
          </form>

          {/* Register */}
          <p className="mt-8 text-center text-gray-600">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-green-700 font-bold hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;