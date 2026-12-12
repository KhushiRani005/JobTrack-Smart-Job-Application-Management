
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

const COLORS = [
  "#3978e8",
  "#6fa4f5",
  "#8b9cf6",
  "#55b8c5",
  "#e58b9b"
];

function Analytics({ applications = [] }) {

  // Application status chart
  const statuses = [
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
    "Rejected"
  ];

  const chartData = statuses.map((status) => ({
    name: status,
    value: applications.filter(
      (app) => app.status === status
    ).length
  })).filter((item) => item.value > 0);

  // Monthly application chart
  const monthlyData = {};

  applications.forEach((app) => {
    if (!app.appliedDate) return;

    const date = new Date(app.appliedDate);

    if (isNaN(date.getTime())) return;

    const month = date.toLocaleString("en-US", {
      month: "short",
      year: "numeric"
    });

    monthlyData[month] = (monthlyData[month] || 0) + 1;
  });

  const barData = Object.entries(monthlyData)
    .map(([month, count]) => ({
      month,
      applications: count
    }))
    .sort((a, b) => {
      return new Date(a.month) - new Date(b.month);
    });

  return (
    <div className="analytics-grid">

      {/* Status Distribution */}
      <div className="analytics-card">
        <div className="analytics-header">
          <h3>Application Status Distribution</h3>
          <p>Track your application progress</p>
        </div>

        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                innerRadius={60}
                paddingAngle={4}
                label
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="analytics-empty">
            No application data available yet.
          </div>
        )}
      </div>

      {/* Monthly Applications */}
      <div className="analytics-card">
        <div className="analytics-header">
          <h3>Applications Over Time</h3>
          <p>Monthly job application activity</p>
        </div>

        {barData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar
                dataKey="applications"
                fill="#3978e8"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="analytics-empty">
            No monthly application data available.
          </div>
        )}
      </div>

    </div>
  );
}

export default Analytics;
