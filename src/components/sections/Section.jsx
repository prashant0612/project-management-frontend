import { useState } from "react";
import TaskCard from "../tasks/TaskCard";
import { HiPlus } from "react-icons/hi";
import { useAuth } from "../../hooks/useAuth";

export default function Section({
  section,
  tasks,
  onAddTask,
  onEditTask,
  onTaskUpdate,
}) {
  const { user } = useAuth();
  const canManage = user?.role === "admin" || user?.role === "manager";

  return (
    <div className="w-80 flex-shrink-0">
      <div className="bg-gray-50 rounded-lg p-3">
        <div className="flex justify-between items-center mb-3 px-2">
          <h3 className="font-semibold text-gray-900">{section.name}</h3>
          <span className="text-sm text-gray-500">{tasks.length} tasks</span>
        </div>

        <div className="space-y-2 max-h-[calc(100vh-300px)] overflow-y-auto">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={() => onEditTask(task)}
              onUpdate={onTaskUpdate}
            />
          ))}

          {canManage && (
            <button
              onClick={onAddTask}
              className="w-full mt-2 p-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-primary-400 hover:text-primary-600 transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <HiPlus className="h-5 w-5" />
              <span className="text-sm">Add Task</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
