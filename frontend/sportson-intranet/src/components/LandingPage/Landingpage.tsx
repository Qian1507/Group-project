import Header from "../Header/Header";
import NewsView from "../NewsView/NewsView";
import SideMenu from "../SideMenu/SideMenu";
import LandingPageGrid from "../Grid/LandingPageGrid";
//import ManualsPage from "../ManualsPage/Manuals";
// import NewsView from "../NewsView/NewsView";
import "./LandingPage.css";
import { Outlet } from "react-router";

const LandingPage = () => {
	return (
		<div className="landing-page">
			<Header />
			<div className="landing-page-body">
				<SideMenu />
				{/* <ManualsPage /> */}
				<LandingPageGrid />
				{/* <main className="landing-page-content">
					<NewsView />
				</main>
				<div className="manual-page">
					<ManualsPage />
				</div> */}
			</div>
		</div>
	);
};

export default LandingPage;
