import { useState } from "react";
import "./OrderCentral.css";
import OrderCentralNav from "../OrderCentralNav/OrderCentralNav";

const OrderCentral = () => {
  const [orderNumber, setOrdereNumber] = useState("134937691");
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const correctOrderNumber = "134937691";

  const handleSearch = () => {
    if (orderNumber === correctOrderNumber) {
      setShowOrderDetails(true);
      setErrorMessage("");
    } else {
      setShowOrderDetails(false);
      setErrorMessage("Felaktigt ordernummer");
    }
  };

  return (
    <div>
      <h3 className="order-central-h3">Ordercentral</h3>
      <OrderCentralNav />
      <div className="order-central-container">
        <div className="order-central-search-container">
          <p className="order-serach-heading">Sök efter en order </p>
          <input
            id="order-input"
            className="order-search-input"
            placeholder="Sök på ordernummer"
            type="text"
            value={orderNumber}
            onChange={(e) => setOrdereNumber(e.target.value)}
          />
          <p className="order-number-error">{errorMessage}</p>
          <button className="order-search-button" onClick={handleSearch}>
            Hämta order
          </button>
          <p className="order-last-update">
            Senaste ändring i systemet 2026-04-22 11:40:23
          </p>
        </div>

        {showOrderDetails && (
          <div className="order-central-info-container">
            <div>
              <div>
                <h5 className="order-central-h5-top">Orderuppgifter</h5>
                <p>Ordernummer: 134937691</p>
                <p>Orderdatum: 2026-03-13 07:51:11</p>
                <p>Orderstatus: BG Godkänt</p>
              </div>
              <div>
                <h5 className="order-central-h5">Beställd vara</h5>
                <div className="order-central-product">
                  <div>
                    <p className="order-central-product-info-top">
                      Tillverkare: Monark
                    </p>
                    <p>Färg: Svart</p>
                    <p>Storlek: 55</p>
                  </div>
                  <img
                    className="order-detail-img"
                    src="https://sportson.cdn-norce.tech/80ea25d7-314b-409f-a48e-180f2e861ae0.jpg?width=150&format=jpg"
                    alt="cykel"
                  />
                </div>
              </div>
            </div>

            <div>
              <h5 className="order-central-h5-top">Kunduppgifter</h5>
              <p>Namn: Bengt Larsson</p>
              <p>Email: julius.lundqvist@sportson.se</p>
              <p>Adress:</p>
              <p>Eklandagatan 64</p>
              <p>412 60 Göteborg</p>
              <p>Telefon: 0732123456</p>
              <p>Personnummer: 19540904-2172</p>
              <p>Verifierat personnummer</p>
              <p>Företag: Bengan/Brapptest (565656-6565)</p>
            </div>
            <div className="order-central-payment">
              <h5 className="order-central-h5-top">Betalning</h5>
              <p>Ordertyp: Förmånscykel</p>
              <p>Rabatt: 12%</p>
              <p>Nettobelopp: 14788:-</p>
              <p>Bruttobelopp: 18485:-</p>
              <p>Totalt fakturabelopp: 16267:-</p>
              <p>Inväntar betalning</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderCentral;
