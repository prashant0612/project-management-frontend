import Link from 'next/link';
import { HiPencil, HiTrash, HiUsers } from 'react-icons/hi';
import { useAuth } from '../../hooks/useAuth';

export default function ProjectCard({ project, onEdit, onDelete }) {
  const { user } = useAuth();
  const canEdit = user?.role === 'admin' || user?.role === 'manager';

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'archived': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start">
        <Link href={`/projects/${project._id}`} className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 hover:text-primary-600">
            {project.name}
          </h3>
        </Link>
        
        {canEdit && (
          <div className="flex space-x-2">
            <button
              onClick={() => onEdit(project)}
              className="text-gray-400 hover:text-primary-600"
            >
              <HiPencil className="h-5 w-5" />
            </button>
            <button
              onClick={() => onDelete(project._id)}
              className="text-gray-400 hover:text-red-600"
            >
              <HiTrash className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
      
      <p className="mt-2 text-gray-600 text-sm line-clamp-2">
        {project.description || 'No description'}
      </p>
      
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
            {project.status}
          </span>
          
          <div className="flex items-center text-gray-500 text-sm">
            <HiUsers className="h-4 w-4 mr-1" />
            <span>{project.teamMembers?.length || 0}</span>
          </div>
        </div>
        
        <div className="text-sm text-gray-500">
          Created by {project?.createdBy?.name || 'Unknown'}
        </div>
      </div>
    </div>
  );
}