import NewsView from "../NewsView/NewsView";
import "./LandingPageGrid.css";
import HeroSlider from "../HeroSlider/HeroSlider";

const LandingPageGrid = () => {
	return (
		<div className="landing-page-grid">
			<div className="news-slider-container">
				<HeroSlider />
			</div>
			<div className="news-view-container">
				<NewsView />
			</div>
			<div className="calendar-container">
				<h3 className="h3-calendar">Kalender</h3>

				<div className="calendar-view">
					<h3 className="h3-calendar-month">April</h3>
					<div className="event-wrapper">
						<div className="calendar-event">
							<div className="date">20-22</div>
							<span className="event-info">Vår kick off!</span>
						</div>
						<div className="calendar-event">
							<div className="date">29</div>
							<span className="event-info">Kundmöte</span>
						</div>
					</div>

					<h3 className="h3-calendar-month">Maj</h3>
					<div className="event-wrapper">
						<div className="calendar-event">
							<div className="date">3</div>
							<span className="event-info">Event med kunder</span>
						</div>
						<div className="calendar-event">
							<div className="date">16-19</div>
							<span className="event-info">Stockholm</span>
						</div>
					</div>

					<h3 className="h3-calendar-month">Juni</h3>
					<div className="event-wrapper">
						<div className="calendar-event">
							<div className="date">4</div>
							<span className="event-info">Nytt sortiment</span>
						</div>
						<div className="calendar-event">
							<div className="date">12-16</div>
							<span className="event-info">Planering höst</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LandingPageGrid;
