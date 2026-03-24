import { useState, useEffect, useCallback } from 'react';
import { projectAPI } from '@/lib/api';
import toast from 'react-hot-toast';

export const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      const response = await projectAPI.getAll();
      setProjects(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch projects');
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  }, []);

  const createProject = useCallback(async (projectData) => {
    try {
      const response = await projectAPI.create(projectData);
      setProjects(prev => [response.data.data, ...prev]);
      toast.success('Project created successfully');
      return response.data.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create project');
      throw err;
    }
  }, []);

  const updateProject = useCallback(async (id, projectData) => {
    try {
      const response = await projectAPI.update(id, projectData);
      setProjects(prev => prev.map(p => p._id === id ? response.data.data : p));
      toast.success('Project updated successfully');
      return response.data.data;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update project');
      throw err;
    }
  }, []);

  const deleteProject = useCallback(async (id) => {
    try {
      await projectAPI.delete(id);
      setProjects(prev => prev.filter(p => p._id !== id));
      toast.success('Project deleted successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete project');
      throw err;
    }
  }, []);

  const getProjectById = useCallback((id) => {
    return projects.find(p => p._id === id);
  }, [projects]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return {
    projects,
    loading,
    error,
    fetchProjects,
    createProject,
    updateProject,
    deleteProject,
    getProjectById,
  };
};