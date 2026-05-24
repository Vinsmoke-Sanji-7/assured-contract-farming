import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const ContractsChart = ({ contracts }) => {
  const data = [
    {
      name: "Pending",
      value: contracts.filter(
        (contract) => contract.status === "pending"
      ).length,
    },
    {
      name: "Accepted",
      value: contracts.filter(
        (contract) => contract.status === "accepted"
      ).length,
    },
    {
      name: "Rejected",
      value: contracts.filter(
        (contract) => contract.status === "rejected"
      ).length,
    },
  ];

  const COLORS = ["#eab308", "#16a34a", "#dc2626"];

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl mb-10">
      <h2 className="text-2xl font-bold mb-6">
        Contract Analytics
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="value"
            radius={[10, 10, 0, 0]}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ContractsChart;