import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-20">
          <h1 className="text-6xl font-extrabold text-green-800">
            Contact Us
          </h1>

          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Get in touch with AgriConnect for
            support, collaboration, and smart
            farming solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Side */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-100 p-10">
            <h2 className="text-4xl font-bold text-green-800 mb-8">
              Get In Touch
            </h2>

            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="bg-green-100 p-5 rounded-2xl text-green-700 text-2xl">
                  <FaEnvelope />
                </div>

                <div>
                  <h3 className="font-bold text-xl">
                    Email
                  </h3>

                  <p className="text-gray-600">
                    support@agriconnect.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-blue-100 p-5 rounded-2xl text-blue-700 text-2xl">
                  <FaPhoneAlt />
                </div>

                <div>
                  <h3 className="font-bold text-xl">
                    Phone
                  </h3>

                  <p className="text-gray-600">
                    +91 9244336898, +91 9109791177, +91 9755532004
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-yellow-100 p-5 rounded-2xl text-yellow-700 text-2xl">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <h3 className="font-bold text-xl">
                    Address
                  </h3>

                  <p className="text-gray-600">
                    Indore, Madhya Pradesh, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-100 p-10">
            <h2 className="text-4xl font-bold text-green-800 mb-8">
              Send Message
            </h2>

            <form className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-200 bg-gray-50 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-200 bg-gray-50 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full border border-gray-200 bg-gray-50 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 transition text-white py-4 rounded-2xl font-bold shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;