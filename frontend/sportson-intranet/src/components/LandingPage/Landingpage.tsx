import Header from "../Header/Header";
import NewsView from "../NewsView/NewsView";
import SideMenu from "../SideMenu/SideMenu";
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
      </div>
    </div>
  );
};

export default LandingPage;
