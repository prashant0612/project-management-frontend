"use client";
import { useState, useEffect } from "react";
import { HiPlus } from "react-icons/hi";
import { useAuth } from "../../../hooks/useAuth";
import ProjectList from "../../../components/projects/ProjectList";
import { projectAPI } from "../../../lib/api";
import ProjectModal from "../../../components/projects/ProjectModal";
import Button from "../../../components/common/Button";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const { user } = useAuth();

  const canCreate = user?.role === "admin" || user?.role === "manager";

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await projectAPI.getAll();
      setProjects(response.data.data);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data) => {
    try {
      const response = await projectAPI.create(data);
      setProjects([response.data.data, ...projects]);
      setModalOpen(false);
    } catch (error) {
      console.error("Failed to create project:", error);
    }
  };

  const handleUpdate = async (id, data) => {
    try {
      const response = await projectAPI.update(id, data);
      setProjects(projects.map((p) => (p._id === id ? response.data.data : p)));
      setEditingProject(null);
      fetchProjects();
    } catch (error) {
      console.error("Failed to update project:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this project?")) return;

    try {
      await projectAPI.delete(id);
      setProjects(projects.filter((p) => p._id !== id));
    } catch (error) {
      console.error("Failed to delete project:", error);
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
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
        {canCreate && (
          <Button onClick={() => setModalOpen(true)}>
            <HiPlus className="h-5 w-5 mr-2" />
            New Project
          </Button>
        )}
      </div>

      <ProjectList
        projects={projects}
        onEdit={setEditingProject}
        onDelete={handleDelete}
      />

      {modalOpen && (
        <ProjectModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSubmit={handleCreate}
          title="Create New Project"
        />
      )}

      {editingProject && (
        <ProjectModal
          isOpen={true}
          onClose={() => setEditingProject(null)}
          onSubmit={(data) => handleUpdate(editingProject._id, data)}
          project={editingProject}
          title="Edit Project"
        />
      )}
    </div>
  );
}
