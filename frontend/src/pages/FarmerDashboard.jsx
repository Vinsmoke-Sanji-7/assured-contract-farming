import StatsCard from "../components/StatsCard";
import { useEffect, useState } from "react";
import axios from "axios";

import AddCropForm from "../components/AddCropForm";
import CropCard from "../components/CropCard";
import ContractCard from "../components/ContractCard";
import WeatherCard from "../components/WeatherCard";
const FarmerDashboard = () => {
  const [crops, setCrops] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  // Fetch Crops
  const fetchCrops = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/crops`);

      setCrops(response.data.crops);
    } catch (error) {
      console.log(error);
    }
  };
  const acceptedContracts = contracts.filter(
    (contract) => contract.status === "accepted",
  );
  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch = contract.cropName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ? true : contract.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Fetch Contracts
  const fetchContracts = async () => {
    try {
      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/contracts`);

      setContracts(response.data.contracts);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCrops();
    fetchContracts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-green-50 p-1 rounded-3xl">
      <div className="mb-10">
        <h1 className="text-5xl font-black text-green-800 tracking-tight">
          Farmer Dashboard
        </h1>

        <p className="text-gray-500 mt-2 text-lg">
          Monitor crops, contracts, and farming activity
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatsCard
          title="Total Crops"
          value={crops.length}
          color="bg-green-600"
        />

        <StatsCard
          title="Available Contracts"
          value={contracts.length}
          color="bg-blue-600"
        />

        <StatsCard
          title="Accepted Contracts"
          value={acceptedContracts.length}
          color="bg-yellow-500"
        />
      </div>
      <div className="mb-10">
        <WeatherCard />
      </div>
      {/* Add Crop Form */}
      <AddCropForm fetchCrops={fetchCrops} />

      {/* Crop List */}
      <div className="mb-10 bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-gray-100">
        <h2 className="text-2xl font-bold mb-5">My Crops</h2>

        {crops.length === 0 ? (
          <p>No Crops Added Yet</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {crops.map((crop) => (
              <CropCard key={crop._id} crop={crop} />
            ))}
          </div>
        )}
      </div>

      {/* Contracts Section */}
      <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-gray-100">
        <h2 className="text-2xl font-bold mb-5">Available Contracts</h2>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search contracts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-200 bg-gray-50 p-4 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-200 bg-gray-50 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {contracts.length === 0 ? (
          <p>No Contracts Available</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContracts.map((contract) => (
              <ContractCard
                key={contract._id}
                contract={contract}
                fetchContracts={fetchContracts}
                userRole="farmer"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmerDashboard;
