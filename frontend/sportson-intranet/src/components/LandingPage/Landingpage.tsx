import Header from "../Header/Header";
import NewsView from "../NewsView/NewsView";
import SideMenu from "../SideMenu/SideMenu";
import ManualsPage from "../ManualsPage/Manuals";
import "./LandingPage.css";

const LandingPage = () => {
	return (
		<div className="landing-page">
			<Header />
			<div className="landing-page-body">
				<SideMenu />
				<main className="landing-page-content">
					<NewsView />
				</main>
				<div className="manual-page">
					<ManualsPage />
				</div>
			</div>
		</div>
	);
};

export default LandingPage;
