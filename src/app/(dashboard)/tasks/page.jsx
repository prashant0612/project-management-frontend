"use client";
import React, { useState } from "react";
import { format } from "date-fns";
import { useTasks } from "../../../hooks/useTasks";
import toast from "react-hot-toast";

const Page = () => {
  const { tasks, loading, error, updateTaskStatus } = useTasks();
  const [updatingTaskId, setUpdatingTaskId] = useState(null);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-600";
      case "medium":
        return "bg-yellow-100 text-yellow-600";
      case "low":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "todo":
        return "bg-gray-100 text-gray-600";
      case "in-progress":
        return "bg-blue-100 text-blue-600";
      case "review":
        return "bg-purple-100 text-purple-600";
      case "done":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "todo":
        return "To Do";
      case "in-progress":
        return "In Progress";
      case "review":
        return "Review";
      case "done":
        return "Done";
      default:
        return status;
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    setUpdatingTaskId(taskId);
    try {
      await updateTaskStatus(taskId, newStatus);
    } catch (error) {
      console.error("Failed to update status:", error);
    } finally {
      setUpdatingTaskId(null);
    }
  };

  if (loading)
    return (
      <div className="p-6 flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  if (error) return <div className="p-6 text-red-500">{error}</div>;

  // Group tasks by status
  const todoTasks = tasks.filter((task) => task.status === "todo");
  const inProgressTasks = tasks.filter((task) => task.status === "in-progress");
  const reviewTasks = tasks.filter((task) => task.status === "review");
  const doneTasks = tasks.filter((task) => task.status === "done");

  const statusColumns = [
    { title: "To Do", status: "todo", tasks: todoTasks, color: "bg-gray-50" },
    {
      title: "In Progress",
      status: "in-progress",
      tasks: inProgressTasks,
      color: "bg-blue-50",
    },
    { title: "Review", status: "review", tasks: reviewTasks, color: "bg-purple-50" },
    { title: "Done", status: "done", tasks: doneTasks, color: "bg-green-50" },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
        <p className="text-gray-600 mt-1">Manage and track your assigned tasks</p>
      </div>

      {tasks.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <div className="text-6xl mb-4">📋</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks assigned</h3>
          <p className="text-gray-500">
            You don't have any tasks yet. Tasks assigned to you will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto">
          {statusColumns.map((column) => (
            <div key={column.status} className="min-w-[280px]">
              <div className={`${column.color} rounded-lg p-4 mb-4`}>
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-gray-900">{column.title}</h2>
                  <span className="bg-white px-2 py-1 rounded-full text-xs font-medium text-gray-600">
                    {column.tasks.length}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {column.tasks.map((task) => (
                  <div
                    key={task._id}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-all duration-200"
                  >
                    {/* Title */}
                    <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                      {task.title}
                    </h3>

                    {/* Description */}
                    {task.description && (
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {task.description}
                      </p>
                    )}

                    {/* Project & Section */}
                    <div className="text-xs text-gray-500 mb-3 space-y-1">
                      {task.projectId?.name && (
                        <p className="flex items-center gap-1">
                          <span>📁</span> {task.projectId.name}
                        </p>
                      )}
                      {task.sectionId?.name && (
                        <p className="flex items-center gap-1">
                          <span>📌</span> {task.sectionId.name}
                        </p>
                      )}
                    </div>

                    {/* Priority Badge */}
                    <div className="mb-3">
                      <span
                        className={`inline-block px-2 py-1 text-xs rounded-full ${getPriorityColor(
                          task.priority
                        )}`}
                      >
                        {task.priority?.charAt(0).toUpperCase() + task.priority?.slice(1) || "Medium"}
                      </span>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      {/* Assignee */}
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white flex items-center justify-center text-sm font-semibold">
                          {task.assigneeId?.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <span className="text-sm text-gray-700 truncate max-w-[100px]">
                          {task.assigneeId?.name || "Unassigned"}
                        </span>
                      </div>

                      {/* Status Dropdown */}
                      <div className="relative">
                        <select
                          value={task.status}
                          onChange={(e) => handleStatusChange(task._id, e.target.value)}
                          disabled={updatingTaskId === task._id}
                          className={`text-xs rounded-lg px-2 py-1 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all ${
                            getStatusColor(task.status)
                          } ${updatingTaskId === task._id ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                          <option value="todo">To Do</option>
                          <option value="in-progress">In Progress</option>
                          <option value="review">Review</option>
                          <option value="done">Done</option>
                        </select>
                        {updatingTaskId === task._id && (
                          <div className="absolute right-0 top-0 bottom-0 flex items-center pr-2">
                            <div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Due Date (if exists) */}
                    {task.dueDate && (
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <p className="text-xs text-gray-500 flex items-center gap-1">
                          <span>📅</span> Due: {format(new Date(task.dueDate), "MMM dd, yyyy")}
                        </p>
                      </div>
                    )}
                  </div>
                ))}

                {column.tasks.length === 0 && (
                  <div className="bg-white rounded-lg border border-gray-200 p-6 text-center">
                    <p className="text-sm text-gray-500">No tasks</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Page;