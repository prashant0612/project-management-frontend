import { useState, useEffect } from "react";
import Modal from "../common/Modal";
import Input from "../common/Input";
import Button from "../common/Button";
import { useUsers } from "../../hooks/useUsers";

export default function ProjectModal({
  isOpen,
  onClose,
  onSubmit,
  project,
  title,
}) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "active",
    teamMembers: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name,
        description: project.description || "",
        status: project.status,
        teamMembers: project.teamMembers?.[0]?._id || "", // ✅ FIX
      });
    } else {
      setFormData({
        name: "",
        description: "",
        status: "active",
        teamMembers: "",
      });
    }
  }, [project]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSubmit(formData);
    setLoading(false);
    onClose();
  };

  const { users } = useUsers();

  // Filter users to only show managers
  const managers = users?.filter((user) => user.role === "manager") || [];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Project Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          placeholder="Enter project name"
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            rows={3}
            className="input-field"
            placeholder="Enter project description"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            value={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.value })
            }
            className="input-field"
          >
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        {/* Manager Selection - Single Select Dropdown */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Assign Manager
          </label>
          <select
            value={formData.teamMembers}
            onChange={(e) =>
              setFormData({ ...formData, teamMembers: e.target.value })
            }
            className="input-field"
          >
            <option value="">Select a manager</option>
            {managers.map((manager) => (
              <option key={manager._id} value={manager._id}>
                {manager.name} {/* 👈 name visible */}
              </option>
            ))}
          </select>
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={loading}>
            {project ? "Update" : "Create"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
