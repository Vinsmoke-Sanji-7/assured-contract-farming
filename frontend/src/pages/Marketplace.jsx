import { useEffect, useState } from "react";

import axios from "axios";

import CropCard from "../components/CropCard";

const Marketplace = () => {
  const [crops, setCrops] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  const [loading, setLoading] = useState(true);

  // Fetch Crops
  const fetchCrops = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/crops`
      );

      setCrops(response.data.crops);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  // Filtered Crops
  const filteredCrops = crops.filter((crop) =>
    crop.cropName
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-extrabold text-green-800">
            Marketplace
          </h1>

          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Browse available crops, prices, and
            farming listings from farmers across
            the platform.
          </p>
        </div>

        {/* Search */}
        <div className="mb-12">
          <input
            type="text"
            placeholder="Search crops..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="w-full border border-gray-200 bg-white/80 backdrop-blur-lg p-5 rounded-3xl shadow-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Crop Listings */}
        {loading ? (
          <div className="text-center text-2xl font-bold text-gray-500">
            Loading Marketplace...
          </div>
        ) : filteredCrops.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-100 p-12 text-center">
            <h2 className="text-3xl font-bold text-gray-600">
              No Crops Found
            </h2>

            <p className="text-gray-500 mt-4">
              Try searching another crop.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCrops.map((crop) => (
              <CropCard
                key={crop._id}
                crop={crop}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Marketplace;