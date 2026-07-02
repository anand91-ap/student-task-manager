import dayjs from "dayjs";
import { FiEdit2, FiTrash2, FiClock } from "react-icons/fi";

const PRIORITY_STYLES = {
  Low: "bg-slate-100 text-slate-600",
  Medium: "bg-orange-100 text-coral",
  High: "bg-red-100 text-red-600",
};

const STATUS_STYLES = {
  Pending: "bg-orange-50 text-coral border-coral",
  "In Progress": "bg-teal-50 text-teal border-teal",
  Completed: "bg-green-50 text-teal-dark border-teal-dark line-through",
};

const TaskCard = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const isOverdue = task.status !== "Completed" && dayjs(task.dueDate).isBefore(dayjs(), "day");

  return (
    <div className="bg-surface rounded-xl shadow-sm p-4 flex flex-col gap-2 border-l-4"
      style={{ borderColor: isOverdue ? "#DC2626" : "#0F766E" }}
    >
      <div className="flex justify-between items-start">
        <h3 className={`font-semibold text-ink ${task.status === "Completed" ? "line-through text-gray-400" : ""}`}>
          {task.title}
        </h3>
        <span className={`text-xs px-2 py-0.5 rounded-full ${PRIORITY_STYLES[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      {task.description && <p className="text-sm text-gray-500">{task.description}</p>}

      <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
        <span className="bg-slate-100 px-2 py-0.5 rounded">{task.subject}</span>
        <span className={`flex items-center gap-1 ${isOverdue ? "text-red-600 font-semibold" : ""}`}>
          <FiClock /> {dayjs(task.dueDate).format("DD MMM YYYY")}
          {isOverdue && " (Overdue)"}
        </span>
      </div>

      <div className="flex items-center justify-between mt-2">
        <select
          value={task.status}
          onChange={(e) => onToggleStatus(task._id, e.target.value)}
          className={`text-xs border rounded px-2 py-1 cursor-pointer ${STATUS_STYLES[task.status]}`}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <div className="flex gap-2">
          <button onClick={() => onEdit(task)} className="text-gray-400 hover:text-teal transition">
            <FiEdit2 />
          </button>
          <button onClick={() => onDelete(task._id)} className="text-gray-400 hover:text-red-600 transition">
            <FiTrash2 />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
