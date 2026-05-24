import { Link } from "react-router-dom";

import {
  FaLeaf,
  FaChartBar,
  FaCloudSun,
  FaFileContract,
} from "react-icons/fa";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-6xl font-extrabold text-green-800 leading-tight">
              Assured Contract Farming System
            </h1>

            <p className="text-xl text-gray-700 mt-8 leading-relaxed">
              Connecting farmers and buyers through
              secure digital contracts, analytics,
              weather insights, and smart farming
              solutions.
            </p>

            <div className="flex gap-5 mt-10">
              <Link
                to="/login"
                className="bg-green-700 hover:bg-green-800 transition text-white px-8 py-4 rounded-2xl font-semibold shadow-lg"
              >
                Get Started
              </Link>

              <Link
                to="/register"
                className="bg-white hover:bg-gray-100 transition border border-green-700 text-green-700 px-8 py-4 rounded-2xl font-semibold shadow-lg"
              >
                Register
              </Link>
            </div>
          </div>

          {/* Right Hero Card */}
          <div className="bg-white rounded-3xl shadow-2xl p-10 border">
            <h2 className="text-3xl font-bold text-green-700 mb-8">
              Platform Highlights
            </h2>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-4 rounded-2xl text-green-700 text-2xl">
                  <FaFileContract />
                </div>

                <div>
                  <h3 className="font-bold text-lg">
                    Smart Contracts
                  </h3>

                  <p className="text-gray-600">
                    Digital contract management between
                    farmers and buyers.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-4 rounded-2xl text-blue-700 text-2xl">
                  <FaCloudSun />
                </div>

                <div>
                  <h3 className="font-bold text-lg">
                    Live Weather
                  </h3>

                  <p className="text-gray-600">
                    Real-time weather monitoring for
                    better farming decisions.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-yellow-100 p-4 rounded-2xl text-yellow-700 text-2xl">
                  <FaChartBar />
                </div>

                <div>
                  <h3 className="font-bold text-lg">
                    Analytics Dashboard
                  </h3>

                  <p className="text-gray-600">
                    Powerful charts and insights for
                    tracking contracts and activities.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-4 rounded-2xl text-green-700 text-2xl">
                  <FaLeaf />
                </div>

                <div>
                  <h3 className="font-bold text-lg">
                    Sustainable Farming
                  </h3>

                  <p className="text-gray-600">
                    Empowering farmers with modern
                    digital agriculture solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-28">
          <h2 className="text-4xl font-bold text-center text-green-800 mb-16">
            Why Choose AgriConnect?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition duration-300">
              <h3 className="text-2xl font-bold mb-4 text-green-700">
                Secure Contracts
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Transparent agreements between
                farmers and buyers with digital
                tracking and approval workflows.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition duration-300">
              <h3 className="text-2xl font-bold mb-4 text-blue-700">
                Smart Analytics
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Real-time charts, insights, and
                statistics to monitor farming
                activities and contract status.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition duration-300">
              <h3 className="text-2xl font-bold mb-4 text-yellow-600">
                Modern Agriculture
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Combining weather forecasting,
                contract farming, and digital tools
                for efficient agriculture management.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;