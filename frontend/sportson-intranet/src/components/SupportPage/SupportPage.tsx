import { useCallback, useEffect, useState } from "react";
import "./SupportPage.css";
import type { SupportResponse, SupportIssue } from "./types";
import SupportIssueModal from "./SupportIssueModal";
import AddIssueModal from "./AddIssueModal";
import { PlusCircle } from "react-feather";
import { useApiFetch } from "../../hooks/useApiFetch";

const SupportPage = () => {
  const [data, setData] = useState<SupportResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedIssue, setSelectedIssue] = useState<SupportIssue | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const apiFetch = useApiFetch();

  const fetchSupportData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await apiFetch("/api/support/issues", {
        method: "GET",
      });

      if (!response) {
        return;
      }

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
  }, [apiFetch]);

  useEffect(() => {
    fetchSupportData();
  }, [fetchSupportData]);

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
            <th>Avdelning</th>
            <th>Status</th>
            <th className="supoort-page-add-issue-btn">
              <button
                type="button"
                className="support-page-add-button"
                onClick={() => setIsAddModalOpen(true)}
                title="Skapa ärende"
              >
                <PlusCircle size={25} />
              </button>
            </th>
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
              <td>{issue.fields.customfield_10001?.name ?? "-"}</td>
              <td
                className={`status-cell status-${issue.fields.status.name
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {issue.fields.status.name}
              </td>
              <td></td>
            </tr>
          ))}
        </tbody>
      </table>

      <SupportIssueModal
        issue={selectedIssue}
        onClose={() => setSelectedIssue(null)}
      />

      <AddIssueModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onIssueCreated={fetchSupportData}
      />
    </div>
  );
};

export default SupportPage;