import { useState } from "react";

import { Link } from "react-router-dom";

import axios from "axios";

import toast from "react-hot-toast";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaLeaf,
  FaUserTag,
} from "react-icons/fa";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "farmer",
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
        `${import.meta.env.VITE_API_URL}/api/auth/register`,
        formData
      );

      toast.success(response.data.message);

      setFormData({
        name: "",
        email: "",
        password: "",
        role: "farmer",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Registration Failed"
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
            Join AgriConnect
          </h1>

          <p className="mt-6 text-lg text-green-100 leading-relaxed">
            Create your account to access smart
            farming dashboards, secure digital
            contracts, analytics, weather insights,
            and modern agricultural tools.
          </p>
        </div>

        {/* Right Side */}
        <div className="p-12">
          <h2 className="text-4xl font-bold text-green-800 mb-3">
            Register
          </h2>

          <p className="text-gray-500 mb-8">
            Create your AgriConnect account
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Name */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Full Name
              </label>

              <div className="flex items-center border border-gray-300 rounded-2xl px-4">
                <FaUser className="text-gray-400" />

                <input
                  type="text"
                  name="name"
                  placeholder="Enter Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full p-4 outline-none rounded-2xl"
                />
              </div>
            </div>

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
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-4 outline-none rounded-2xl"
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
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full p-4 outline-none rounded-2xl"
                />
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Select Role
              </label>

              <div className="flex items-center border border-gray-300 rounded-2xl px-4">
                <FaUserTag className="text-gray-400" />

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full p-4 outline-none rounded-2xl bg-transparent"
                >
                  <option value="farmer">
                    Farmer
                  </option>

                  <option value="buyer">
                    Buyer
                  </option>

                  <option value="admin">
                    Admin
                  </option>
                </select>
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-green-700 hover:bg-green-800 transition text-white py-4 rounded-2xl font-bold text-lg shadow-lg"
            >
              Register
            </button>
          </form>

          {/* Login */}
          <p className="mt-8 text-center text-gray-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-green-700 font-bold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;