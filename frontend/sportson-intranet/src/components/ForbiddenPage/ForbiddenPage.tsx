import { useLocation, useNavigate } from "react-router";
import "./ForbiddenPage.css";

type ForbiddenLocationState = {
  returnTo?: string;
};

const ForbiddenPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as ForbiddenLocationState | null;
  const returnTo = state?.returnTo ?? "/";

  return (
    <div className="forbidden-page">
      <div className="forbidden-card">
        <h1>403</h1>
        <h2>Åtkomst nekad</h2>
        <p>Du har inte behörighet att visa den här sidan.</p>

        <button
          type="button"
          className="forbidden-link"
          onClick={() => navigate(returnTo, { replace: true })}
        >
          Tillbaka
        </button>
      </div>
    </div>
  );
};

export default ForbiddenPage;
