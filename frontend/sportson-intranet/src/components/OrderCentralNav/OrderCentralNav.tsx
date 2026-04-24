import { useState } from "react";
import "./OrderCentralNav.css";
import { ChevronDown } from "react-feather";

const OrderCentralNav = () => {
  const [activeMenuItem, setActiveMenuItem] = useState("manage-orders");
  const [activeBenefitsItem, setActiveBenefitsItem] = useState("");
  const [isBenefitsMenuOpen, setIsBenefitsMenuOpen] = useState(false);

  const getMenuButtonClassName = (menuItem: string) => {
    if (activeMenuItem === menuItem) {
      return "o-menu-button o-menu-button-active";
    }

    return "o-menu-button";
  };

  const getDropdownButtonClassName = (dropdownItem: string) => {
    if (activeBenefitsItem === dropdownItem) {
      return "o-dropdown-button o-dropdown-button-active";
    }

    return "o-dropdown-button";
  };

  const handleMenuItemClick = (menuItem: string) => {
    setActiveMenuItem(menuItem);
    setActiveBenefitsItem("");
    setIsBenefitsMenuOpen(false);
  };

  const handleBenefitsMenuToggle = () => {
    setIsBenefitsMenuOpen((previousState) => {
      return !previousState;
    });
  };

  const handleBenefitsItemClick = (benefitsItem: string) => {
    setActiveBenefitsItem(benefitsItem);
    setIsBenefitsMenuOpen(false);
  };

  return (
    <nav className="o-nav">
      <ul className="o-menu">
        <li>
          <button
            className={getMenuButtonClassName("manage-orders")}
            onClick={() => handleMenuItemClick("manage-orders")}
          >
            HANTERA ORDER
          </button>
        </li>
        <li className="o-dropdown">
          <button className="o-menu-button" onClick={handleBenefitsMenuToggle}>
            FÖRMÅNSCYKEL <ChevronDown />
          </button>
          {isBenefitsMenuOpen && (
            <ul className="o-dropdown-menu">
              <li>
                <button
                  className={getDropdownButtonClassName("window")}
                  onClick={() => handleBenefitsItemClick("window")}
                >
                  Fönster
                </button>
              </li>
              <li>
                <button
                  className={getDropdownButtonClassName("company")}
                  onClick={() => handleBenefitsItemClick("company")}
                >
                  Företag
                </button>
              </li>
              <li>
                <button
                  className={getDropdownButtonClassName("manuals")}
                  onClick={() => handleBenefitsItemClick("manuals")}
                >
                  Handböcker
                </button>
              </li>
            </ul>
          )}
        </li>
        <li>
          <button
            className={getMenuButtonClassName("web-orders")}
            onClick={() => handleMenuItemClick("web-orders")}
          >
            WEBBORDRAR
          </button>
        </li>
        <li>
          <button
            className={getMenuButtonClassName("agreement-customers")}
            onClick={() => handleMenuItemClick("agreement-customers")}
          >
            AVTALSKUNDER
          </button>
        </li>
        <li>
          <button
            className={getMenuButtonClassName("click-collect-suppliers")}
            onClick={() => handleMenuItemClick("click-collect-suppliers")}
          >
            CLICK & COLLECT LEVERANTÖRER
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default OrderCentralNav;
