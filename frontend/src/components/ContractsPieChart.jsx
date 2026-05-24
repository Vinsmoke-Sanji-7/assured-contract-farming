import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const ContractsPieChart = ({ contracts }) => {
  const pending = contracts.filter(
    (contract) => contract.status === "pending"
  ).length;

  const accepted = contracts.filter(
    (contract) => contract.status === "accepted"
  ).length;

  const rejected = contracts.filter(
    (contract) => contract.status === "rejected"
  ).length;

  const data = [
    {
      name: "Pending",
      value: pending,
    },
    {
      name: "Accepted",
      value: accepted,
    },
    {
      name: "Rejected",
      value: rejected,
    },
  ];

  const COLORS = [
    "#eab308",
    "#16a34a",
    "#dc2626",
  ];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl mb-10">
      <h2 className="text-2xl font-bold mb-6">
        Contracts Distribution
      </h2>

      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={140}
            dataKey="value"
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ContractsPieChart;