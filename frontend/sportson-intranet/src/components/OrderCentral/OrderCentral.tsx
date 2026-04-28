import { useState } from "react";
import "./OrderCentral.css";
import OrderCentralNav from "../OrderCentralNav/OrderCentralNav";
import type { OrderResponse } from "./OrderCentralTypes";

const fallbackOrder: OrderResponse = {
  orderNo: "134937691",
  orderDate: "2026-03-13T07:51:11.75Z",
  orderStatusText: "BG Godkänt",
  firstName: "Alinho ",
  lastName: "Elefantsson",
  email: "julius.lundqvist@sportson.se",
  address: "Österlånggatan 64",
  zipCode: "461 34",
  city: "Trollhättan",
  phone: "0736008275",
  socialSecNo: "19540904-2172",
  socialSecNoVerifyStatus: true,
  company: "Julius/Brapptest (565656-6565)",
  orderType: "Förmånscykel",
  invoiceDiscountText: "12%",
  waitingForCredit: true,
  totalAmount: 14788,
  totalGrossAmount: 18485,
  totalInvoiceAmount: "16267",
  manufacturerId: 22998,
  manufacturerCode: "Monark",
  color: "Svart",
  size: "55",
  imageLink:
    "https://sportson.cdn-norce.tech/80ea25d7-314b-409f-a48e-180f2e861ae0.jpg?width=150&format=jpg",
};

const OrderCentral = () => {
  const [orderNumber, setOrdereNumber] = useState("134937691");
  const [order, setOrder] = useState<OrderResponse | null>(null);
  const [showOrderDetails, setShowOrderDetails] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSearch = async () => {
    if (!orderNumber.trim()) {
      setShowOrderDetails(false);
      setErrorMessage("Ange ett ordernummer");
      setOrder(null);
      return;
    }

    if (!/^\d+$/.test(orderNumber)) {
      setOrder(null);
      setShowOrderDetails(false);
      setErrorMessage("Ordernummer får bara innehålla siffror");
      return;
    }

    try {
      const response = await fetch(`/api/order/${orderNumber}`);

      if (response.status === 404) {
        setOrder(null);
        setShowOrderDetails(false);
        setErrorMessage("Felaktigt ordernummer");
        return;
      }

      if (!response.ok) {
        setOrder(fallbackOrder);
        setShowOrderDetails(true);
        setErrorMessage("");
        return;
      }

      const data: OrderResponse = await response.json();

      setOrder(data);
      setShowOrderDetails(true);
      setErrorMessage("");
    } catch {
      setOrder(fallbackOrder);
      setShowOrderDetails(true);
      setErrorMessage("");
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
            Senaste ändringen i systemet 2026-04-22 11:40:23
          </p>
        </div>

        {showOrderDetails && order && (
          <div className="order-central-info-container">
            <div>
              <div>
                <h5 className="order-central-h5-top">Orderuppgifter</h5>
                <p>Ordernummer: {order.orderNo}</p>
                <p>
                  Orderdatum:{" "}
                  {order.orderDate
                    ? new Date(order.orderDate).toLocaleString("sv-SE")
                    : ""}
                </p>
                <p>Orderstatus: {order.orderStatusText}</p>
              </div>
              <div>
                <h5 className="order-central-h5">Beställd vara</h5>
                <div className="order-central-product">
                  <div>
                    <p className="order-central-product-info-top">
                      Tillverkare: {order.manufacturerCode}
                    </p>
                    <p>Färg: {order.color}</p>
                    <p>Storlek: {order.size}</p>
                  </div>
                  <img
                    className="order-detail-img"
                    src={order.imageLink ?? ""}
                    alt="cykel"
                  />
                </div>
              </div>
            </div>

            <div>
              <h5 className="order-central-h5-top">Kunduppgifter</h5>
              <p>
                Namn: {order.firstName} {order.lastName}
              </p>
              <p>Email: {order.email}</p>
              <p>Adress:</p>
              <p>{order.address}</p>
              <p>
                {order.zipCode} {order.city}
              </p>
              <p>Telefon: {order.phone}</p>
              <p>Personnummer: {order.socialSecNo}</p>

              <p>
                {order.socialSecNoVerifyStatus
                  ? "Verifierat personnummer"
                  : "Ej verifierat personnummer"}
              </p>
              <p>Företag: {order.company}</p>
            </div>
            <div className="order-central-payment">
              <h5 className="order-central-h5-top">Betalning</h5>
              <p>Ordertyp: {order.orderType}</p>
              <p>Rabatt: {order.invoiceDiscountText}</p>
              <p>Nettobelopp: {order.totalAmount}:-</p>
              <p>Bruttobelopp: {order.totalGrossAmount}:-</p>
              <p>Totalt fakturabelopp: {order.totalInvoiceAmount}:-</p>
              <p>
                {order.waitingForCredit
                  ? "Inväntar betalning"
                  : "Betalning klar"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderCentral;
