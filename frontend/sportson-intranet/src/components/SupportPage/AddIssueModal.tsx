import { useState } from "react";
import IssueModal from "./IssueModal";

type AddIssueModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onIssueCreated: () => Promise<void>;
};

type AddIssueFormData = {
  title: string;
  description: string;
  department: string;
};

const AddIssueModal = ({
  isOpen,
  onClose,
  onIssueCreated,
}: AddIssueModalProps) => {
  const [formData, setFormData] = useState<AddIssueFormData>({
    title: "",
    description: "",
    department: "IT",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClose = () => {
    setError("");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/support/issues", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          department: formData.department,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to create issue");
      }

      await onIssueCreated();

      setFormData({
        title: "",
        description: "",
        department: "IT",
      });

      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <IssueModal isOpen={isOpen} onClose={handleClose}>
      <h2>Skapa ärende</h2>

      <form className="add-issue-form" onSubmit={handleSubmit}>
        <label>
          Titel
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Beskrivning
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={6}
            required
          />
        </label>

        <label>
          Department
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="IT">IT</option>
            <option value="Inköp">Inköp</option>
            <option value="Marknad">Marknad</option>
          </select>
        </label>

        {error && <p className="add-issue-form-error">{error}</p>}

        <div className="add-issue-form-actions">
          <button type="button" onClick={handleClose} disabled={isSubmitting}>
            Avbryt
          </button>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Skapar..." : "Skapa"}
          </button>
        </div>
      </form>
    </IssueModal>
  );
};

export default AddIssueModal;
