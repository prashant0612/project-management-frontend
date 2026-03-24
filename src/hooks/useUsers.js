import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { userAPI } from "../lib/api";

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalUsers: 0,
    limit: 10,
    hasNextPage: false,
    hasPrevPage: false,
  });
  const [stats, setStats] = useState({
    admin: 0,
    manager: 0,
    member: 0,
    total: 0,
  });
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    search: "",
    role: "",
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await userAPI.getAll(filters);

      setUsers(response.data.data.users);
      setPagination(response.data.data.pagination);
      setStats(response.data.data.stats);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch users");
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  const updateUserRole = useCallback(
    async (userId, newRole) => {
      try {
        const response = await userAPI.updateRole(userId, newRole);
        setUsers((prev) =>
          prev.map((user) => (user._id === userId ? response.data.data : user)),
        );
        toast.success("User role updated successfully");
        fetchUsers(); // Refresh to update stats
        return response.data.data;
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to update role");
        throw err;
      }
    },
    [fetchUsers],
  );

  const deleteUser = useCallback(
    async (userId) => {
      if (!confirm("Are you sure you want to delete this user?")) return;

      try {
        await userAPI.delete(userId);
        toast.success("User deleted successfully");
        fetchUsers(); // Refresh the list
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to delete user");
        throw err;
      }
    },
    [fetchUsers],
  );

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  }, []);

  const changePage = useCallback((newPage) => {
    setFilters((prev) => ({ ...prev, page: newPage }));
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return {
    users,
    loading,
    error,
    pagination,
    stats,
    filters,
    updateFilters,
    changePage,
    updateUserRole,
    deleteUser,
    refreshUsers: fetchUsers,
  };
};
