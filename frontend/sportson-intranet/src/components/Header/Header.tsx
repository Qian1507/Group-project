import logo from "../../assets/sportson-logo.png";
import "./Header.css";

const Header = () => {
  const handleLogout = async () => {
    await fetch("/api/login/logout", {
      method: "POST",
      credentials: "include",
    });

    window.location.href = "/login";
  };

  return (
    <div className="header">
      <img src={logo} alt="Sportson logo" className="header-logo" />

      <button className="signout-button" onClick={handleLogout}>
        LOGGA UT
      </button>
    </div>
  );
};

export default Header;