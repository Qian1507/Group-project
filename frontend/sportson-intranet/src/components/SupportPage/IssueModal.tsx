import type { ReactNode } from "react";

type IssueModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
};

const IssueModal = ({ isOpen, onClose, children }: IssueModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>
        {children}
      </div>
    </div>
  );
};

export default IssueModal;
