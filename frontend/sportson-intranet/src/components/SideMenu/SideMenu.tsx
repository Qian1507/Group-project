import "./SideMenu.css";
import { useState } from "react";
import { NavLink } from "react-router";

const SideMenu = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(true);

  const handleToggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const sideMenuClasses = isMenuOpen ? "side-menu open" : "side-menu closed";
  const toggleButtonText = isMenuOpen ? "Stäng meny" : "Öppna meny";

  return (
    <aside className={sideMenuClasses}>
      <button className="menu-toggle-button" onClick={handleToggleMenu}>
        {toggleButtonText}
      </button>
      {isMenuOpen && (
        <>
          <nav>
            <ul className="side-menu-ul">
              <li>
                <NavLink to="" end>
                  NEWS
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
            </ul>
          </nav>
        </>
      )}
    </aside>
  );
};

export default SideMenu;
