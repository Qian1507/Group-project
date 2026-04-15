import logo from "../../assets/sportson-logo.png";
import "./Header.css";

const Header = () => {
  return (
    <div className="header">
      <img src={logo} alt="Sportson logo" className="header-logo" />
      <button className="signout-button">LOGGA UT</button>
    </div>
  );
};

export default Header;
