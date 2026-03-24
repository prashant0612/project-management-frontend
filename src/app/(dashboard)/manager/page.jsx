"use client";

import { useState, useEffect } from "react";
import StatsCard from "../../../components/dashboard/StatsCard";
import TaskChart from "../../../components/dashboard/TaskChart";
import {
  HiFolder,
  HiClipboardList,
  HiUsers,
  HiCheckCircle,
  HiUserGroup,
} from "react-icons/hi";
import toast from "react-hot-toast";
import { dashboardAPI } from "../../../lib/api";
import Link from "next/link";

export default function ManagerDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchManagerData();
  }, []);

  const fetchManagerData = async () => {
    try {
      const response = await dashboardAPI.getManager();
      setDashboardData(response.data.data);
    } catch (error) {
      toast.error("Failed to load dashboard data");
      console.error("Error fetching manager data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
        return "text-green-600 bg-green-100";
      case "in-progress":
        return "text-blue-600 bg-blue-100";
      case "pending":
        return "text-yellow-600 bg-yellow-100";
      case "overdue":
        return "text-red-600 bg-red-100";
      default:
        return "text-gray-600 bg-gray-100";
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const stats = dashboardData || {
    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    completionRate: 0,
    tasksByStatus: [],
    teamMembers: [],
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Manager Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome back! Here's an overview of your team's progress
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Projects"
          value={stats.totalProjects || 0}
          icon={HiFolder}
          color="bg-blue-500"
          link="/manager/projects"
        />
        <StatsCard
          title="Total Tasks"
          value={stats.totalTasks || 0}
          icon={HiClipboardList}
          color="bg-green-500"
          link="/manager/tasks"
        />
        <StatsCard
          title="Team Members"
          value={stats.teamMembers?.length || 0}
          icon={HiUsers}
          color="bg-purple-500"
          link="/manager/team"
        />
        <StatsCard
          title="Completion Rate"
          value={`${stats.completionRate || 0}%`}
          icon={HiCheckCircle}
          color="bg-indigo-500"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TaskChart
          data={stats.tasksByStatus || []}
          title="Tasks by Status"
          description="Distribution of all tasks across your projects"
        />
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Team Members
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            People working on your projects
          </p>
          {stats.teamMembers && stats.teamMembers.length > 0 ? (
            <div className="space-y-3">
              {stats.teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                      {member.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {member.name || "Unknown"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {member.email || "No email"}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(member.role)}`}
                  >
                    {member.role || "Member"}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <HiUserGroup className="h-12 w-12 mx-auto mb-2 text-gray-400" />
              <p>No team members assigned yet</p>
              <Link
                href="/manager/team"
                className="text-sm text-blue-600 hover:text-blue-800 mt-2 inline-block"
              >
                Add team members →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tasks by Status Details */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Task Overview
            </h2>
            <Link
              href="/manager/tasks"
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              View All Tasks →
            </Link>
          </div>
          {stats.totalTasks > 0 ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Total Tasks</span>
                <span className="text-2xl font-bold text-gray-900">
                  {stats.totalTasks}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Completed Tasks</span>
                <span className="text-2xl font-bold text-green-600">
                  {stats.completedTasks}
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Pending Tasks</span>
                <span className="text-2xl font-bold text-yellow-600">
                  {stats.totalTasks - stats.completedTasks}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-green-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${stats.completionRate}%` }}
                />
              </div>
              <p className="text-sm text-gray-500 text-center">
                Overall completion: {stats.completionRate}%
              </p>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <HiClipboardList className="h-12 w-12 mx-auto mb-2 text-gray-400" />
              <p>No tasks created yet</p>
              <Link
                href="/manager/tasks/create"
                className="text-sm text-blue-600 hover:text-blue-800 mt-2 inline-block"
              >
                Create your first task →
              </Link>
            </div>
          )}
        </div>

        {/* Projects Overview */}
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Projects Overview
            </h2>
            <Link
              href="/manager/projects"
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              View All Projects →
            </Link>
          </div>
          {stats.totalProjects > 0 ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Active Projects</span>
                <span className="text-2xl font-bold text-blue-600">
                  {stats.totalProjects}
                </span>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">
                  Quick Stats:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 bg-blue-50 rounded-lg text-center">
                    <p className="text-xs text-gray-600">Projects</p>
                    <p className="text-lg font-bold text-blue-600">
                      {stats.totalProjects}
                    </p>
                  </div>
                  <div className="p-2 bg-green-50 rounded-lg text-center">
                    <p className="text-xs text-gray-600">Tasks</p>
                    <p className="text-lg font-bold text-green-600">
                      {stats.totalTasks}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <HiFolder className="h-12 w-12 mx-auto mb-2 text-gray-400" />
              <p>No projects created yet</p>
              <Link
                href="/manager/projects/create"
                className="text-sm text-blue-600 hover:text-blue-800 mt-2 inline-block"
              >
                Create your first project →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href="/manager/projects/create"
            className="flex items-center justify-center gap-2 px-4 py-3 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <HiFolder className="h-5 w-5" />
            <span>Create Project</span>
          </Link>
          <Link
            href="/manager/tasks/create"
            className="flex items-center justify-center gap-2 px-4 py-3 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors"
          >
            <HiClipboardList className="h-5 w-5" />
            <span>Create Task</span>
          </Link>
          <Link
            href="/manager/team"
            className="flex items-center justify-center gap-2 px-4 py-3 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors"
          >
            <HiUserGroup className="h-5 w-5" />
            <span>Manage Team</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
