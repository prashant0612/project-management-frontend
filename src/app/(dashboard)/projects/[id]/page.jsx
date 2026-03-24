"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";  
import { HiPlus } from "react-icons/hi"; 
import toast from "react-hot-toast";
import { projectAPI, sectionAPI, taskAPI } from "../../../../lib/api";
import TaskBoard from "../../../../components/tasks/TaskBoard";
import SectionModal from "../../../../components/sections/SectionModal";
import Button from "../../../../components/common/Button";
import { useAuth } from "../../../../hooks/useAuth";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [sections, setSections] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const { user } = useAuth();

  const canManage = user?.role === "admin" || user?.role === "manager";

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [projectRes, sectionsRes, tasksRes] = await Promise.all([
        projectAPI
          .getAll()
          .then((res) => res.data.data.find((p) => p._id === id)),
        sectionAPI.getByProject(id),
        taskAPI.getAll({ projectId: id }),
      ]);

      setProject(projectRes);
      setSections(sectionsRes.data.data);
      setTasks(tasksRes.data.data);
    } catch (error) {
      toast.error("Failed to load project data");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSection = async (data) => {
    try {
      const response = await sectionAPI.create({ ...data, projectId: id });
      setSections([...sections, response.data.data]);
      setModalOpen(false);
      toast.success("Section created successfully");
    } catch (error) {
      toast.error("Failed to create section");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{project?.name}</h1>
        <p className="text-gray-600 mt-1">{project?.description}</p>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Tasks</h2>
        {canManage && (
          <Button onClick={() => setModalOpen(true)}>
            <HiPlus className="h-5 w-5 mr-2" />
            Add Section
          </Button>
        )}
      </div>

      <TaskBoard
        sections={sections}
        tasks={tasks}
        projectId={id}
        onTaskUpdate={fetchData}
      />

      <SectionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateSection}
      />
    </div>
  );
}
