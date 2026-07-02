import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const STATUS_COLORS = { Pending: "#F97316", "In Progress": "#14B8A6", Completed: "#0F766E" };
const PRIORITY_COLORS = { Low: "#94A3B8", Medium: "#F97316", High: "#DC2626" };

const StatsCharts = ({ stats }) => {
  if (!stats) return null;

  const statusData = Object.entries(stats.byStatus).map(([name, value]) => ({ name, value }));
  const priorityData = Object.entries(stats.byPriority).map(([name, value]) => ({ name, value }));

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-surface rounded-xl shadow-sm p-4">
        <p className="text-sm text-gray-500 mb-1">Total Tasks</p>
        <p className="text-3xl font-display font-bold text-ink">{stats.total}</p>
        <p className="text-sm text-coral mt-2">{stats.overdue} overdue</p>
      </div>

      <div className="bg-surface rounded-xl shadow-sm p-4">
        <p className="text-sm text-gray-500 mb-2">By Status</p>
        <ResponsiveContainer width="100%" height={120}>
          <PieChart>
            <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={30} outerRadius={50}>
              {statusData.map((entry) => (
                <Cell key={entry.name} fill={STATUS_COLORS[entry.name]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-surface rounded-xl shadow-sm p-4">
        <p className="text-sm text-gray-500 mb-2">By Priority</p>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={priorityData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" fontSize={12} />
            <YAxis allowDecimals={false} fontSize={12} width={24} />
            <Tooltip />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {priorityData.map((entry) => (
                <Cell key={entry.name} fill={PRIORITY_COLORS[entry.name]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatsCharts;
