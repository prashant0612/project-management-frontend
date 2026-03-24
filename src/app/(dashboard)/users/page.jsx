"use client";
import React, { useState, useEffect } from "react";
import { useUsers } from "../../../hooks/useUsers";
import UserStatsCards from "../../../components/users/UserStatsCards";
import UserFilters from "../../../components/users/UserFilters";
import UserTable from "../../../components/users/UserTable";
import UserSkeleton from "../../../components/users/UserSkeleton";
import Pagination from "../../../components/common/Pagination";

export default function UsersPage() {
  const {
    users,
    loading,
    pagination,
    stats,
    updateFilters,
    changePage,
    updateUserRole,
    deleteUser,
  } = useUsers();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRole, setSelectedRole] = useState("");

  // Debounce search to avoid too many API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      updateFilters({ search: searchTerm, role: selectedRole });
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, selectedRole, updateFilters]);

  if (loading && users.length === 0) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          User Management
        </h1>
        <UserStatsCards stats={{ total: 0, admin: 0, manager: 0, member: 0 }} />
        <UserSkeleton />
      </div>
    );
  }

  const userData = users?.filter((user) => user.role !== "admin") || [];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
        <p className="text-gray-600 mt-1">
          Manage and organize all users in your organization
        </p>
      </div>

      {/* Statistics Cards */}
      <UserStatsCards stats={stats} />

      {/* Filters */}
      <UserFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedRole={selectedRole}
        setSelectedRole={setSelectedRole}
      />

      {/* Users Table */}
      {loading ? (
        <UserSkeleton />
      ) : (
        <>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <UserTable
              users={userData || []}
              onUpdateRole={updateUserRole}
              onDelete={deleteUser}
            />
          </div>

          {/* Pagination */}
          {pagination.totalUsers > 0 && (
            <div className="mt-6">
              <Pagination
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                totalItems={pagination.totalUsers}
                itemsPerPage={pagination.limit}
                onPageChange={changePage}
              />
            </div>
          )}

          {/* Empty State */}
          {userData.length === 0 && (
            <div className="text-center py-12 bg-white rounded-lg shadow">
              <p className="text-gray-500">No users found</p>
              <p className="text-sm text-gray-400 mt-1">
                Try adjusting your filters
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
