import { useState, useEffect } from "react";
import Modal from "../common/Modal";
import Input from "../common/Input";
import Button from "../common/Button";

export default function SectionModal({
  isOpen,
  onClose,
  onSubmit,
  section,
  projectId,
}) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (section) {
      setName(section.name);
    } else {
      setName("");
    }
  }, [section]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setLoading(true);
    await onSubmit({ name, projectId });
    setLoading(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={section ? "Edit Section" : "Create New Section"}
      size="sm"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Section Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Enter section name (e.g., To Do, In Progress, Done)"
          autoFocus
        />

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={loading}>
            {section ? "Update" : "Create"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
