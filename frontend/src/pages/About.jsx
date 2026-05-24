import {
  FaLeaf,
  FaHandshake,
  FaChartLine,
  FaCloudSun,
} from "react-icons/fa";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <h1 className="text-6xl font-extrabold text-green-800">
            About AgriConnect
          </h1>

          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto leading-relaxed">
            AgriConnect is a smart digital contract
            farming platform designed to connect
            farmers and buyers through secure,
            transparent, and technology-driven
            agricultural solutions.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-gray-100 hover:-translate-y-2 transition-all">
            <div className="text-5xl text-green-700 mb-6">
              <FaLeaf />
            </div>

            <h2 className="text-2xl font-bold mb-4 text-green-800">
              Smart Farming
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Helping farmers adopt modern digital
              agricultural practices for better
              productivity and growth.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-gray-100 hover:-translate-y-2 transition-all">
            <div className="text-5xl text-blue-700 mb-6">
              <FaHandshake />
            </div>

            <h2 className="text-2xl font-bold mb-4 text-blue-800">
              Secure Contracts
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Transparent agreements between buyers
              and farmers with proper contract
              management workflows.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-gray-100 hover:-translate-y-2 transition-all">
            <div className="text-5xl text-yellow-600 mb-6">
              <FaChartLine />
            </div>

            <h2 className="text-2xl font-bold mb-4 text-yellow-700">
              Analytics
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Real-time dashboards and statistics
              help users monitor agricultural
              activities efficiently.
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-gray-100 hover:-translate-y-2 transition-all">
            <div className="text-5xl text-cyan-600 mb-6">
              <FaCloudSun />
            </div>

            <h2 className="text-2xl font-bold mb-4 text-cyan-700">
              Weather Insights
            </h2>

            <p className="text-gray-600 leading-relaxed">
              Integrated weather forecasting helps
              farmers make better agricultural
              decisions.
            </p>
          </div>
        </div>

        {/* Mission */}
        <div className="mt-24 bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-100 p-12">
          <h2 className="text-4xl font-extrabold text-center text-green-800 mb-8">
            Our Mission
          </h2>

          <p className="text-lg text-gray-700 text-center leading-relaxed max-w-4xl mx-auto">
            Our mission is to modernize agriculture
            through digital technology by providing
            a reliable platform where farmers and
            buyers can collaborate securely,
            transparently, and efficiently while
            improving productivity and market
            accessibility.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;