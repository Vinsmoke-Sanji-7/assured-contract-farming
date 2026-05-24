import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

import StatsCard from "../components/StatsCard";

const AdminDashboard = () => {
  const [contracts, setContracts] = useState([]);

  const fetchContracts = async () => {
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/contracts`
      );

      setContracts(response.data.contracts || []);
    } catch (error) {
      toast.error("Failed to fetch contracts");
    }
  };

  const deleteContract = async (id) => {
    try {
      await axios.delete(
        `${import.meta.env.VITE_API_URL}/api/contracts/${id}`
      );

      toast.success("Contract Deleted");

      fetchContracts();
    } catch (error) {
      toast.error("Delete Failed");
    }
  };

  useEffect(() => {
    fetchContracts();
  }, []);

  const acceptedContracts = contracts.filter(
    (contract) => contract.status === "accepted"
  );

  const pendingContracts = contracts.filter(
    (contract) => contract.status === "pending"
  );

  return (
    <div>
      <h1 className="text-4xl font-bold text-red-700 mb-8">
        Admin Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatsCard
          title="Total Contracts"
          value={contracts.length}
          color="bg-blue-600"
        />

        <StatsCard
          title="Accepted Contracts"
          value={acceptedContracts.length}
          color="bg-green-600"
        />

        <StatsCard
          title="Pending Contracts"
          value={pendingContracts.length}
          color="bg-yellow-500"
        />
      </div>

      {/* Contracts */}
      <div>
        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          All Contracts
        </h2>

        {contracts.length === 0 ? (
          <p>No Contracts Found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contracts.map((contract) => (
              <div
                key={contract._id}
                className="bg-white rounded-2xl shadow-lg border p-6 hover:shadow-2xl transition duration-300"
              >
                <h2 className="text-2xl font-bold text-blue-700 mb-5">
                  {contract.cropName}
                </h2>

                <div className="space-y-3 text-gray-700">
                  <p className="flex justify-between">
                    <span className="font-semibold">
                      Quantity
                    </span>

                    <span>{contract.quantity}</span>
                  </p>

                  <p className="flex justify-between">
                    <span className="font-semibold">
                      Price
                    </span>

                    <span>₹{contract.price}</span>
                  </p>

                  <p className="flex justify-between">
                    <span className="font-semibold">
                      Duration
                    </span>

                    <span>{contract.duration}</span>
                  </p>

                  <p className="flex justify-between items-center">
                    <span className="font-semibold">
                      Status
                    </span>

                    <span
                      className={`px-3 py-1 rounded-full text-sm font-bold text-white ${
                        contract.status === "accepted"
                          ? "bg-green-600"
                          : contract.status === "rejected"
                          ? "bg-red-600"
                          : "bg-yellow-500"
                      }`}
                    >
                      {contract.status}
                    </span>
                  </p>
                </div>

                <button
                  onClick={() =>
                    deleteContract(contract._id)
                  }
                  className="w-full mt-6 bg-red-600 hover:bg-red-700 transition text-white py-3 rounded-xl font-semibold"
                >
                  Delete Contract
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;