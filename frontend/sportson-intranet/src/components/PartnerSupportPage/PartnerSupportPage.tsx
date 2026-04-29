import Header from "../Header/Header";
import SupportPage from "../SupportPage/SupportPage";
import "./PartnerSupportPage.css";
import { NavLink } from "react-router";

const PartnerSupportPage = () => {
  return (
    <>
      <Header />

      <main className="partner-support-page">
        <SupportPage />
        <NavLink to="/partner/ordercentral">Ordercentral</NavLink>
      </main>
    </>
  );
};

export default PartnerSupportPage;