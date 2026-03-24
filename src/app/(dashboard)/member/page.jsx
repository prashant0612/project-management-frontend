'use client';

import { useState, useEffect } from 'react';
import StatsCard from '../../../components/dashboard/StatsCard';
import TaskChart from '../../../components/dashboard/TaskChart';
import { HiClipboardList, HiCheckCircle, HiClock, HiExclamationCircle, HiCalendar, HiUser, HiFolder } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { dashboardAPI } from '../../../lib/api';
import Link from 'next/link';

export default function MemberDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMemberData();
  }, []);

  const fetchMemberData = async () => {
    try {
      const response = await dashboardAPI.getMember();
      setDashboardData(response.data.data);
      setTasks(response.data.data.tasks || []);
    } catch (error) {
      toast.error('Failed to load dashboard data');
      console.error('Error fetching member data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'text-green-600 bg-green-100';
      case 'inprogress':
      case 'in-progress':
        return 'text-blue-600 bg-blue-100';
      case 'review':
        return 'text-purple-600 bg-purple-100';
      case 'todo':
        return 'text-yellow-600 bg-yellow-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return <HiCheckCircle className="h-4 w-4" />;
      case 'inprogress':
      case 'in-progress':
        return <HiClock className="h-4 w-4" />;
      case 'review':
        return <HiExclamationCircle className="h-4 w-4" />;
      case 'todo':
        return <HiClipboardList className="h-4 w-4" />;
      default:
        return <HiClipboardList className="h-4 w-4" />;
    }
  };

  const getStatusLabel = (status) => {
    switch (status?.toLowerCase()) {
      case 'todo':
        return 'To Do';
      case 'inprogress':
      case 'in-progress':
        return 'In Progress';
      case 'review':
        return 'Review';
      case 'completed':
        return 'Completed';
      default:
        return status || 'Unknown';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const stats = dashboardData?.stats || {
    total: 0,
    todo: 0,
    inProgress: 0,
    review: 0,
    completed: 0
  };

  // Prepare data for chart
  const tasksByStatus = [
    { name: 'To Do', value: stats.todo || 0, color: '#F59E0B' },
    { name: 'In Progress', value: stats.inProgress || 0, color: '#3B82F6' },
    { name: 'Review', value: stats.review || 0, color: '#8B5CF6' },
    { name: 'Completed', value: stats.completed || 0, color: '#10B981' },
  ].filter(item => item.value > 0);

  // Calculate completion rate
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
        <p className="text-gray-600 mt-1">Track and manage your assigned tasks</p>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Tasks"
          value={stats.total || 0}
          icon={HiClipboardList}
          color="bg-blue-500"
          link="/member/tasks"
        />
        <StatsCard
          title="Completed"
          value={stats.completed || 0}
          icon={HiCheckCircle}
          color="bg-green-500"
        />
        <StatsCard
          title="In Progress"
          value={stats.inProgress || 0}
          icon={HiClock}
          color="bg-yellow-500"
        />
        <StatsCard
          title="Completion Rate"
          value={`${completionRate}%`}
          icon={HiCheckCircle}
          color="bg-purple-500"
        />
      </div>

      {/* Task Progress and Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Task Progress Overview */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Task Progress</h2>
          {stats.total > 0 ? (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Overall Progress</span>
                <span className="text-2xl font-bold text-purple-600">{completionRate}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-purple-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-yellow-50 rounded-lg p-3 text-center">
                  <p className="text-sm text-gray-600">To Do</p>
                  <p className="text-2xl font-bold text-yellow-600">{stats.todo || 0}</p>
                </div>
                <div className="bg-blue-50 rounded-lg p-3 text-center">
                  <p className="text-sm text-gray-600">In Progress</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.inProgress || 0}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3 text-center">
                  <p className="text-sm text-gray-600">Review</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.review || 0}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3 text-center">
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-green-600">{stats.completed || 0}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <HiClipboardList className="h-12 w-12 mx-auto mb-2 text-gray-400" />
              <p>No tasks assigned yet</p>
              <p className="text-sm mt-1">Tasks assigned to you will appear here</p>
            </div>
          )}
        </div>

        {/* Tasks by Status Chart */}
        {tasksByStatus.length > 0 ? (
          <TaskChart 
            data={tasksByStatus} 
            title="Tasks by Status" 
            description="Distribution of your tasks across different stages"
          />
        ) : (
          <div className="bg-white rounded-lg shadow p-6 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <HiClipboardList className="h-12 w-12 mx-auto mb-2 text-gray-400" />
              <p>No data to display</p>
            </div>
          </div>
        )}
      </div>

      {/* My Tasks List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">My Tasks</h2>
            <Link 
              href="/member/tasks" 
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              View All Tasks →
            </Link>
          </div>
        </div>
        
        {tasks.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {tasks.map((task) => (
              <div key={task._id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h3 className="text-md font-medium text-gray-900">{task.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)} flex items-center gap-1`}>
                        {getStatusIcon(task.status)}
                        {getStatusLabel(task.status)}
                      </span>
                      {task.priority && (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                        </span>
                      )}
                    </div>
                    
                    {task.description && (
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{task.description}</p>
                    )}
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500 flex-wrap">
                      {task.projectId && (
                        <div className="flex items-center gap-1">
                          <HiFolder className="h-4 w-4" />
                          <span>{task.projectId.name || 'Unnamed Project'}</span>
                        </div>
                      )}
                      {task.sectionId && (
                        <div className="flex items-center gap-1">
                          <HiClipboardList className="h-4 w-4" />
                          <span>{task.sectionId.name || 'Unnamed Section'}</span>
                        </div>
                      )}
                      {task.dueDate && (
                        <div className={`flex items-center gap-1 ${isOverdue(task.dueDate) && task.status !== 'completed' ? 'text-red-600' : ''}`}>
                          <HiCalendar className="h-4 w-4" />
                          <span>{formatDate(task.dueDate)}</span>
                          {isOverdue(task.dueDate) && task.status !== 'completed' && (
                            <span className="text-red-600 font-medium ml-1">(Overdue)</span>
                          )}
                        </div>
                      )}
                      {task.assigneeId && typeof task.assigneeId === 'object' && task.assigneeId.name && (
                        <div className="flex items-center gap-1">
                          <HiUser className="h-4 w-4" />
                          <span>Assigned to: {task.assigneeId.name}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {task.status !== 'completed' && (
                    <Link
                      href={`/member/tasks/${task._id}/update`}
                      className="ml-4 px-3 py-1.5 text-sm bg-blue-50 text-blue-700 rounded-md hover:bg-blue-100 transition-colors whitespace-nowrap"
                    >
                      Update Status
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <HiClipboardList className="h-12 w-12 mx-auto mb-3 text-gray-400" />
            <p className="text-gray-500">No tasks assigned to you yet</p>
            <p className="text-sm text-gray-400 mt-1">When you get assigned tasks, they'll appear here</p>
          </div>
        )}
      </div>

      {/* Quick Stats Summary */}
      {stats.total > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Quick Summary</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-gray-600">Tasks To Do</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.todo}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">In Progress</p>
              <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">In Review</p>
              <p className="text-2xl font-bold text-purple-600">{stats.review}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Completed</p>
              <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}