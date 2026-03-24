import { useState } from "react";
import Section from "../sections/Section";
import TaskModal from "./TaskModal";

export default function TaskBoard({
  sections,
  tasks,
  projectId,
  onTaskUpdate,
}) {
  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState(null);
  const [editingTask, setEditingTask] = useState(null);

  const getTasksBySection = (sectionId) => {
    return tasks.filter((task) => task.sectionId?._id === sectionId);
  };

  const handleAddTask = (sectionId) => {
    setSelectedSection(sectionId);
    setEditingTask(null);
    setTaskModalOpen(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setSelectedSection(task.sectionId?._id);
    setTaskModalOpen(true);
  };

  return (
    <div className="overflow-x-auto">
      <div className="flex space-x-6 pb-4 min-w-max">
        {sections.map((section) => (
          <Section
            key={section._id}
            section={section}
            tasks={getTasksBySection(section._id)}
            onAddTask={() => handleAddTask(section._id)}
            onEditTask={handleEditTask}
            onTaskUpdate={onTaskUpdate}
          />
        ))}
      </div>

      <TaskModal
        isOpen={taskModalOpen}
        onClose={() => setTaskModalOpen(false)}
        sectionId={selectedSection}
        projectId={projectId}
        task={editingTask}
        onSuccess={onTaskUpdate}
      />
    </div>
  );
}
