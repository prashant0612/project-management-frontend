import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { sectionAPI, taskAPI } from "../lib/api";

export const useTasks = (projectId = null, initialFilters = {}) => {
  const [tasks, setTasks] = useState([]);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(initialFilters);

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const queryParams = { ...filters };
      if (projectId) queryParams.projectId = projectId;

      const response = await taskAPI.getAll(queryParams);
      setTasks(response.data.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch tasks");
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [filters, projectId]);

  const fetchSections = useCallback(async () => {
    if (!projectId) return;

    try {
      const response = await sectionAPI.getByProject(projectId);
      setSections(response.data.data);
    } catch (err) {
      console.error("Failed to fetch sections:", err);
    }
  }, [projectId]);

  const createTask = useCallback(async (taskData) => {
    try {
      const response = await taskAPI.create(taskData);
      setTasks((prev) => [response.data.data, ...prev]);
      toast.success("Task created successfully");
      return response.data.data;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create task");
      throw err;
    }
  }, []);

  const updateTask = useCallback(async (id, taskData) => {
    try {
      const response = await taskAPI.update(id, taskData);
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? response.data.data : t)),
      );
      toast.success("Task updated successfully");
      return response.data.data;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update task");
      throw err;
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    try {
      await taskAPI.delete(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success("Task deleted successfully");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete task");
      throw err;
    }
  }, []);

  const updateTaskStatus = useCallback(async (id, status) => {
    try {
      const response = await taskAPI.update(id, { status });
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? response.data.data : t)),
      );
      toast.success("Task status updated");
      return response.data.data;
    } catch (err) {
      toast.error("Failed to update task status");
      throw err;
    }
  }, []);

  const getTasksBySection = useCallback(
    (sectionId) => {
      return tasks.filter((task) => task.sectionId?._id === sectionId);
    },
    [tasks],
  );

  const getTasksByStatus = useCallback(
    (status) => {
      return tasks.filter((task) => task.status === status);
    },
    [tasks],
  );

  const getTaskStats = useCallback(() => {
    return {
      total: tasks.length,
      todo: tasks.filter((t) => t.status === "todo").length,
      inProgress: tasks.filter((t) => t.status === "in-progress").length,
      review: tasks.filter((t) => t.status === "review").length,
      done: tasks.filter((t) => t.status === "done").length,
    };
  }, [tasks]);

  useEffect(() => {
    fetchTasks();
    fetchSections();
  }, [fetchTasks, fetchSections]);

  return {
    tasks,
    sections,
    loading,
    error,
    filters,
    setFilters,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    updateTaskStatus,
    getTasksBySection,
    getTasksByStatus,
    getTaskStats,
  };
};
