import OrderCentral from "../OrderCentral/OrderCentral";
import Header from "../Header/Header";
import "./PartnerOrderCentralPage.css";
import { NavLink } from "react-router";


const PartnerOrderCentralPage = () => {
  return (
    <>
      <Header />
        <main className="partner-ordercentral-page">
          <div>
            <OrderCentral />
          </div>
          <div>
            <NavLink to="/partner/support">Fel anmälan</NavLink>
          </div>
        </main>
    </>
  );
};

export default PartnerOrderCentralPage;
