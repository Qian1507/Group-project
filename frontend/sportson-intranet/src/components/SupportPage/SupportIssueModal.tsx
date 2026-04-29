import type { SupportIssue } from "./types";
import { getTextFromJiraDescription } from "./jira";
import IssueModal from "./IssueModal";

type SupportIssueModalProps = {
  issue: SupportIssue | null;
  onClose: () => void;
};

const SupportIssueModal = ({ issue, onClose }: SupportIssueModalProps) => {
  return (
    <IssueModal isOpen={issue !== null} onClose={onClose}>
      {issue && (
        <>
          <h2>{issue.fields.summary}</h2>

          <p>
            <strong>Beskrivning:</strong>
          </p>

          <p>{getTextFromJiraDescription(issue.fields.description)}</p>

          <div className="issue-modal-footer">
            <span>
              <strong>Ärendenummer:</strong> {issue.key}
            </span>
            <span>
              <strong>Avdelning:</strong>{" "}
              {issue.fields.customfield_10001?.name ?? "-"}
            </span>
            <p>
              <span>
                <strong>Status:</strong>
              </span>
              <span
                className={`status-cell status-${issue.fields.status.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {issue.fields.status.name}
              </span>
            </p>
          </div>
        </>
      )}
    </IssueModal>
  );
};

export default SupportIssueModal;
