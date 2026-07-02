import { useState, useEffect } from "react";
import { FiX } from "react-icons/fi";

const emptyTask = {
  title: "",
  description: "",
  subject: "",
  dueDate: "",
  priority: "Medium",
  status: "Pending",
};

const TaskModal = ({ isOpen, onClose, onSave, editingTask }) => {
  const [form, setForm] = useState(emptyTask);

  useEffect(() => {
    if (editingTask) {
      setForm({ ...editingTask, dueDate: editingTask.dueDate?.slice(0, 10) });
    } else {
      setForm(emptyTask);
    }
  }, [editingTask, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div onClick={onClose} className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="bg-surface rounded-xl w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-ink">
          <FiX size={20} />
        </button>
        <h2 className="text-xl font-display font-bold mb-4 text-ink">
          {editingTask ? "Edit Task" : "New Task"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            type="text"
            name="title"
            placeholder="Task title"
            value={form.title}
            onChange={handleChange}
            required
            className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal"
          />
          <textarea
            name="description"
            placeholder="Description (optional)"
            value={form.description}
            onChange={handleChange}
            rows={2}
            className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal"
          />
          <input
            type="text"
            name="subject"
            placeholder="Subject (e.g. DBMS, OS)"
            value={form.subject}
            onChange={handleChange}
            className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              required
              className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal"
            />
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-teal hover:bg-teal-dark transition text-white font-semibold py-2 rounded mt-2"
          >
            {editingTask ? "Update Task" : "Add Task"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
