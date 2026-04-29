import { useEffect, useState } from "react";
import logo from "../../assets/sportson-logo.png";
import "./Header.css";

type CurrentUser = {
  user: string | null;
  email: string | null;
  role?: string;
  isLoggedIn: boolean;
};

const Header = () => {
  const [user, setUser] = useState<CurrentUser | null>(null);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await fetch("/api/me", {
          method: "GET",
          credentials: "include",
        });

        if (!response.ok) {
          return;
        }

        const data: CurrentUser = await response.json();
        setUser(data);
      } catch {
        setUser(null);
      }
    };

    fetchCurrentUser();
  }, []);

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

      <div className="header-right">
        {user?.email && (
          <div className="header-user">
            <span>Inloggad som</span>
            <strong>{user.email}</strong>
          </div>
        )}

        <button className="signout-button" onClick={handleLogout}>
          LOGGA UT
        </button>
      </div>
    </div>
  );
};

export default Header;