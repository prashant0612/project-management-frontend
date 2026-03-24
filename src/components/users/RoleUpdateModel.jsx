"use client";
import React, { useState } from "react";
import { X, Shield } from "lucide-react";

const RoleUpdateModal = ({ isOpen, onClose, user, onUpdateRole, loading }) => {
  const [selectedRole, setSelectedRole] = useState(user?.role || "member");
  const [updating, setUpdating] = useState(false);

  const roles = [
    {
      value: "admin",
      label: "Admin",
      color: "purple",
      description: "Full system access",
    },
    {
      value: "manager",
      label: "Manager",
      color: "blue",
      description: "Can manage users and content",
    },
    {
      value: "member",
      label: "Member",
      color: "green",
      description: "Basic user access",
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    setUpdating(true);
    try {
      await onUpdateRole(user._id, selectedRole);
      onClose();
    } catch (error) {
      // Error is already handled in the hook
      console.error("Failed to update role:", error);
    } finally {
      setUpdating(false);
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "admin":
        return "text-purple-600";
      case "manager":
        return "text-blue-600";
      case "member":
        return "text-green-600";
      default:
        return "text-gray-600";
    }
  };

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-purple-600" />
            <h2 className="text-xl font-semibold text-gray-900">
              Update User Role
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">User</p>
              <p className="font-medium text-gray-900">{user.name}</p>
              <p className="text-sm text-gray-500">{user.email}</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select New Role
              </label>
              <div className="space-y-3">
                {roles.map((role) => (
                  <label
                    key={role.value}
                    className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                      selectedRole === role.value
                        ? `border-${role.color}-500 bg-${role.color}-50`
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      checked={selectedRole === role.value}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="h-4 w-4 text-purple-600 focus:ring-purple-500"
                    />
                    <div className="ml-3 flex-1">
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-medium ${getRoleColor(role.value)}`}
                        >
                          {role.label}
                        </span>
                        {user.role === role.value && (
                          <span className="text-xs text-gray-500">Current</span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500">
                        {role.description}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {selectedRole !== user.role && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-sm text-yellow-800">
                  ⚠️ This will change the user's permissions immediately.
                </p>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-3 p-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
              disabled={updating || loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={selectedRole === user.role || updating || loading}
              className="px-4 py-2 text-sm font-medium text-white bg-purple-600 border border-transparent rounded-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {updating ? "Updating..." : "Update Role"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RoleUpdateModal;
