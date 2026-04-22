import Header from "../Header/Header";
import SideMenu from "../SideMenu/SideMenu";
import "./LandingPage.css";
import { Outlet } from "react-router";

const LandingPage = () => {
    return (
        <div className="landing-page">
            <Header />
            <div className="landing-page-body">
                <SideMenu />
                <main className="landing-page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default LandingPage;