import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { FiPlus } from "react-icons/fi";
import Navbar from "../components/Navbar.jsx";
import TaskCard from "../components/TaskCard.jsx";
import TaskModal from "../components/TaskModal.jsx";
import StatsCharts from "../components/StatsCharts.jsx";
import api from "../api/axios.js";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filters, setFilters] = useState({ status: "", priority: "" });
  const [loading, setLoading] = useState(true);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      const { data } = await api.get("/tasks", { params });
      setTasks(data);
    } catch (err) {
      toast.error("Could not load tasks");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const loadStats = async () => {
    const { data } = await api.get("/tasks/stats");
    setStats(data);
  };

  useEffect(() => {
    loadTasks();
    loadStats();
  }, [loadTasks]);

  const handleSave = async (form) => {
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask._id}`, form);
        toast.success("Task updated");
      } else {
        await api.post("/tasks", form);
        toast.success("Task added");
      }
      setModalOpen(false);
      setEditingTask(null);
      loadTasks();
      loadStats();
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this task?")) return;
    await api.delete(`/tasks/${id}`);
    toast.success("Task deleted");
    loadTasks();
    loadStats();
  };

  const handleToggleStatus = async (id, status) => {
    await api.put(`/tasks/${id}`, { status });
    loadTasks();
    loadStats();
  };

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-display font-bold text-ink">My Tasks</h1>
          <button
            onClick={() => {
              setEditingTask(null);
              setModalOpen(true);
            }}
            className="flex items-center gap-2 bg-coral hover:bg-orange-600 transition text-white font-semibold px-4 py-2 rounded-lg"
          >
            <FiPlus /> Add Task
          </button>
        </div>

        <StatsCharts stats={stats} />

        <div className="flex gap-3 mb-4">
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="border rounded px-3 py-1.5 text-sm bg-surface"
          >
            <option value="">All Status</option>
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
          <select
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
            className="border rounded px-3 py-1.5 text-sm bg-surface"
          >
            <option value="">All Priority</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        {loading && <p className="text-gray-500">Loading tasks...</p>}
        {!loading && tasks.length === 0 && (
          <p className="text-gray-500">No tasks yet. Click "Add Task" to create your first one.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={(t) => {
                setEditingTask(t);
                setModalOpen(true);
              }}
              onDelete={handleDelete}
              onToggleStatus={handleToggleStatus}
            />
          ))}
        </div>
      </div>

      <TaskModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSave}
        editingTask={editingTask}
      />
    </div>
  );
};

export default Dashboard;
