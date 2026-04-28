import { useState } from "react";
import SupplierCard from "../SupplierCard/SupplierCard";
import "./Suppliers.css";
import { mockSuppliers } from "./supplierMockData";

type Supplier = {
  _id: string;
  imageUrl?: string;
  supplierName: string;
};

const Suppliers = () => {
  const [activeMenuItem, setActiveMenuItem] = useState("suppliers");

  const suppliers = mockSuppliers as Supplier[];

  const getMenuButtonClassName = (menuItem: string) => {
    if (activeMenuItem === menuItem) {
      return "s-menu-button s-menu-button-active";
    }

    return "o-menu-button";
  };

  const handleMenuItemClick = (menuItem: string) => {
    setActiveMenuItem(menuItem);
  };

  return (
    <div className="supplier-container">
      <h1>Leverantörer</h1>

      <nav className="s-nav">
        <ul className="s-menu">
          <li>
            <button
              className={getMenuButtonClassName("suppliers")}
              onClick={() => handleMenuItemClick("suppliers")}
            >
              LEVERANTÖRER
            </button>
          </li>
          <li>
            <button
              className={getMenuButtonClassName("brands")}
              onClick={() => handleMenuItemClick("brands")}
            >
              VARUMÄRKEN
            </button>
          </li>
        </ul>
      </nav>
      <div className="supplier-card-container">
        {suppliers.map((s) => (
          <SupplierCard key={s._id} supplier={s} />
        ))}
      </div>
    </div>
  );
};

export default Suppliers;
