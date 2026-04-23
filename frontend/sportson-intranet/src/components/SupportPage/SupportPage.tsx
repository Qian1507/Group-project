import { useEffect, useState } from "react";
import "./SupportPage.css";
import type { SupportResponse, SupportIssue } from "./types";
import { getTextFromJiraDescription } from "./jira";
import IssueModal from "./IssueModal";

const SupportPage = () => {
  const [data, setData] = useState<SupportResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedIssue, setSelectedIssue] = useState<SupportIssue | null>(null);

  useEffect(() => {
    const fetchSupportData = async () => {
      try {
        const response = await fetch("/api/support/issues");

        if (!response.ok) {
          throw new Error("Failed to fetch support data");
        }

        const result: SupportResponse = await response.json();
        setData(result);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSupportData();
  }, []);

  if (loading) {
    return <h1 className="support-h1">Loading...</h1>;
  }

  if (error) {
    return <h1 className="support-h1">{error}</h1>;
  }

  return (
    <div>
      <h1 className="support-h1">Support</h1>

      <table className="support-page-table">
        <thead>
          <tr>
            <th>Ärendnummer</th>
            <th>Ärende</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data?.issues.map((issue) => (
            <tr
              className="support-issue"
              key={issue.id}
              onClick={() => setSelectedIssue(issue)}
            >
              <td>{issue.key}</td>
              <td>{issue.fields.summary}</td>
              <td
                className={`status-cell status-${issue.fields.status.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {issue.fields.status.name}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <IssueModal
        isOpen={selectedIssue !== null}
        onClose={() => setSelectedIssue(null)}
      >
        {selectedIssue && (
          <>
            <h2>{selectedIssue.fields.summary}</h2>
            <p>
              <strong>Beskrivning:</strong>
            </p>

            <p>
              {getTextFromJiraDescription(selectedIssue.fields.description)}
            </p>

            <div className="issue-modal-footer">
              <span>
                <strong>Ärendenummer:</strong> {selectedIssue.key}
              </span>
              <span>
                <strong>Status:</strong>
              </span>
              <span
                className={`status-cell status-${selectedIssue.fields.status.name.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {selectedIssue.fields.status.name}
              </span>
            </div>
          </>
        )}
      </IssueModal>
    </div>
  );
};

export default SupportPage;
