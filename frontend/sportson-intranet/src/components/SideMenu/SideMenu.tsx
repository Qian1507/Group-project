import "./SideMenu.css";
import { useState } from "react";
import { NavLink } from "react-router";
import { ArrowLeft, Menu } from "react-feather";

const SideMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  const handleToggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const sideMenuClasses = isMenuOpen ? "side-menu open" : "side-menu closed";
  const toggleButtonText = isMenuOpen ? "STÄNG MENY" : "";

  return (
    <aside className={sideMenuClasses}>
      <button className="menu-toggle-button" onClick={handleToggleMenu}>
        <span>{toggleButtonText}</span>
        {isMenuOpen ? (
          <ArrowLeft className="menu-toggle-icon-open" />
        ) : (
          <Menu className="menu-toggle-icon-close" />
        )}
      </button>
      {isMenuOpen && (
        <>
          <nav>
            <ul className="side-menu-ul">
              <li>
                <NavLink to="" end>
                  NYHETER
                </NavLink>
              </li>
              <li>
                <NavLink to="campaigns">KAMPANJER</NavLink>
              </li>
              <li>
                <NavLink to="service">BUTIKSSERVICE</NavLink>
              </li>
              <li>
                <NavLink to="ordercentral">ORDERCENTRAL</NavLink>
              </li>
              <li>
                <NavLink to="suppliers">LEVERANTÖRER</NavLink>
              </li>
              <li>
                <NavLink to="contacts">KONTAKTER</NavLink>
              </li>
              <li>
                <NavLink to="support">SUPPORT</NavLink>
              </li>
            </ul>
          </nav>
        </>
      )}
    </aside>
  );
};

export default SideMenu;
