'use client';

import { useState, useEffect } from 'react'; 
import StatsCard from '../../../components/dashboard/StatsCard';
import TaskChart from '../../../components/dashboard/TaskChart';
import { HiFolder, HiClipboardList, HiUsers } from 'react-icons/hi';
import toast from 'react-hot-toast';
import { dashboardAPI } from '../../../lib/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await dashboardAPI.getAdmin();
      setStats(response.data.data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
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
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatsCard
          title="Total Projects"
          value={stats?.totalProjects || 0}
          icon={HiFolder}
          color="bg-blue-500"
        />
        <StatsCard
          title="Total Tasks"
          value={stats?.totalTasks || 0}
          icon={HiClipboardList}
          color="bg-green-500"
        />
        <StatsCard
          title="Total Users"
          value={stats?.totalUsers || 0}
          icon={HiUsers}
          color="bg-purple-500"
        />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TaskChart data={stats?.tasksByStatus || []} title="Tasks by Status" />
        <TaskChart data={stats?.projectsByStatus || []} title="Projects by Status" />
      </div>
    </div>
  );
}