import NewsView from "../NewsView/NewsView";
import "./LandingPageGrid.css";

const LandingPageGrid = () => {
	return (
		<div className="landing-page-grid">
			<div className="news-slider-container">new slider</div>
			<div className="news-view-container">
				<NewsView />
			</div>
			<div className="calender-container">kalender</div>
		</div>
	);
};

export default LandingPageGrid;
