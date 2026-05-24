import SkeletonCard from "../components/SkeletonCard";
import ContractsPieChart from "../components/ContractsPieChart";
import ContractsChart from "../components/ContractsChart";
import StatsCard from "../components/StatsCard";
import { useEffect, useState } from "react";
import axios from "axios";

import CreateContractForm from "../components/CreateContractForm";
import ContractCard from "../components/ContractCard";

const BuyerDashboard = () => {
  const [contracts, setContracts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  // Fetch Contracts
  const fetchContracts = async () => {
    try {
      setLoading(true);

      const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/contracts`);

      setContracts(response.data.contracts);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const acceptedContracts = contracts.filter(
    (contract) => contract.status === "accepted",
  );

  const pendingContracts = contracts.filter(
    (contract) => contract.status === "pending",
  );

  const recentActivities = contracts.slice(-5).reverse();

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch = contract.cropName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ? true : contract.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  useEffect(() => {
    fetchContracts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-blue-50 p-1 rounded-3xl">
      <div className="mb-10">
        <h1 className="text-5xl font-black text-blue-800 tracking-tight">
          Buyer Dashboard
        </h1>

        <p className="text-gray-500 mt-2 text-lg">
          Manage contracts, analytics, and farming partnerships
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <StatsCard
          title="Total Contracts"
          value={contracts.length}
          color="bg-blue-600"
        />

        <StatsCard
          title="Pending Contracts"
          value={pendingContracts.length}
          color="bg-yellow-500"
        />

        <StatsCard
          title="Accepted Contracts"
          value={acceptedContracts.length}
          color="bg-green-600"
        />
      </div>
      <ContractsChart contracts={contracts} />

      <ContractsPieChart contracts={contracts} />

      <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-gray-100 mb-10">
        <h2 className="text-2xl font-bold mb-5 text-gray-800">
          Recent Activity
        </h2>

        <div className="space-y-4">
          {recentActivities.length === 0 ? (
            <p className="text-gray-500">No recent activity</p>
          ) : (
            recentActivities.map((contract) => (
              <div
                key={contract._id}
                className="flex items-center justify-between border-b pb-3"
              >
                <div>
                  <h3 className="font-semibold text-lg">{contract.cropName}</h3>

                  <p className="text-gray-500 text-sm">
                    ₹{contract.price} • {contract.duration}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-white text-sm font-semibold ${
                    contract.status === "accepted"
                      ? "bg-green-500"
                      : contract.status === "rejected"
                        ? "bg-red-500"
                        : "bg-yellow-500"
                  }`}
                >
                  {contract.status}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Contract Form */}
      <CreateContractForm fetchContracts={fetchContracts} />
      {/* Contract List */}
      <div className="bg-white/80 backdrop-blur-lg p-8 rounded-3xl shadow-xl border border-gray-100">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          Created Contracts
        </h2>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search by crop name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-200 bg-gray-50 p-4 rounded-2xl w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-gray-200 bg-gray-50 p-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : contracts.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
            <h2 className="text-2xl font-bold text-gray-500">
              No Contracts Created Yet
            </h2>

            <p className="text-gray-400 mt-2">
              Create your first farming contract.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContracts.map((contract) => (
              <ContractCard
                key={contract._id}
                contract={contract}
                fetchContracts={fetchContracts}
                userRole="buyer"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BuyerDashboard;
