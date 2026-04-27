import { Link } from "react-router";
import "./ForbiddenPage.css";

const ForbiddenPage = () => {
	return (
		<div className="forbidden-page">
			<div className="forbidden-card">
				<h1>403</h1>
				<h2>Åtkomst nekad</h2>
				<p>Du har inte behörighet att visa den här sidan.</p>

				<Link to="/" className="forbidden-link">
					Till startsidan
				</Link>
			</div>
		</div>
	);
};

export default ForbiddenPage;