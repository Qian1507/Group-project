import OrderCentral from "../OrderCentral/OrderCentral";
import Header from "../Header/Header";
import "./PartnerOrderCentralPage.css";

const PartnerOrderCentralPage = () => {
  return (
    <>
      <Header />

      <main className="partner-ordercentral-page">
        <OrderCentral />
      </main>
    </>
  );
};

export default PartnerOrderCentralPage;
