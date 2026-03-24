import { HiPencil, HiCalendar, HiFlag } from "react-icons/hi";
import { format } from "date-fns";
import { useAuth } from "../../hooks/useAuth";
import { HiTrash } from "react-icons/hi";
import { taskAPI } from "../../lib/api";
import toast from "react-hot-toast";

export default function TaskCard({ task, onEdit, onUpdate }) {
  const { user } = useAuth();
  const canEdit = user?.role !== "member" || task.assigneeId?._id === user?._id;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "urgent":
        return "text-red-600 bg-red-100";
      case "high":
        return "text-orange-600 bg-orange-100";
      case "medium":
        return "text-yellow-600 bg-yellow-100";
      case "low":
        return "text-green-600 bg-green-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "todo":
        return "bg-gray-100 text-gray-800";
      case "in-progress":
        return "bg-yellow-100 text-yellow-800";
      case "review":
        return "bg-purple-100 text-purple-800";
      case "done":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleDelete = async (e) => {
    e.stopPropagation(); // prevent card click issues

    const confirmDelete = confirm("Are you sure you want to delete this task?");
    if (!confirmDelete) return;

    try {
      await taskAPI.delete(task._id);
      toast.success("Task deleted");
      onUpdate(); // refresh tasks
    } catch (error) {
      toast.error("Failed to delete task");
    }
  };

  return (
    <div className="bg-white rounded-lg p-3 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
          {task.description && (
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>

        {canEdit && (
          <div className="flex items-center ml-2 space-x-1">
            {/* Edit */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(task);
              }}
              className="text-gray-400 hover:text-primary-600"
            >
              <HiPencil className="h-4 w-4" />
            </button>

            {/* Delete */}
            <button
              onClick={handleDelete}
              className="text-gray-400 hover:text-red-600"
            >
              <HiTrash className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {task.priority && (
            <span
              className={`px-2 py-0.5 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}
            >
              <HiFlag className="h-3 w-3 inline mr-1" />
              {task.priority}
            </span>
          )}

          <span
            className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusBadge(task.status)}`}
          >
            {task.status}
          </span>
        </div>

        {task.dueDate && (
          <div className="flex items-center text-xs text-gray-500">
            <HiCalendar className="h-3 w-3 mr-1" />
            {format(new Date(task.dueDate), "MMM dd")}
          </div>
        )}
      </div>

      {task.assigneeId && (
        <div className="mt-2 text-xs text-gray-500">
          Assigned to: {task.assigneeId.name}
        </div>
      )}
    </div>
  );
}
