import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router";
import LandingPage from "./components/LandingPage/Landingpage";
import ManualsPage from "./components/ManualsPage/Manuals";
import TemporaryPage from "./components/TemporaryPage/TemporaryPage";
import LoginPage from "./components/loginpage/LoginPage";
import LandingPageGrid from "./components/Grid/LandingPageGrid";
import SupportPage from "./components/SupportPage/SupportPage";
import Campaigns from "./components/Campaigns/Campaigns";
import Suppliers from "./components/Suppliers/Suppliers";


import OrderCentral from "./components/OrderCentral/OrderCentral";
import ForbiddenPage from "./components/ForbiddenPage/ForbiddenPage";
import { checkLoginStatus } from "./utils/auth";
import PartnerOrderCentralPage from "./components/PartnerOrderCentralPage/PartnerOrderCentralPage";
import PartnerSupportPage from "./components/PartnerSupportPage/PartnerSupportPage";

type RouterProps = {
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
};

const Router = ({ isLoggedIn, setIsLoggedIn }: RouterProps) => {
  const location = useLocation();
  const [isCheckingLogin, setIsCheckingLogin] = useState(true);
  const [role, setRole] = useState("");

  useEffect(() => {
    const checkAuth = async () => {
      setIsCheckingLogin(true);

      const authStatus = await checkLoginStatus();

      setIsLoggedIn(authStatus.isLoggedIn);
      setRole(authStatus.role || "");

      setIsCheckingLogin(false);
    };

    checkAuth();
  }, [location.pathname, setIsLoggedIn]);

  if (isCheckingLogin) {
    return <div>Loading...</div>;
  }

  const startPage =
    role.toLowerCase() === "partner" ? "/partner/ordercentral" : "/";

  return (
    <Routes>
      <Route
        path="/login"
        element={
          isLoggedIn ? (
            <Navigate to={startPage} replace />
          ) : (
            <LoginPage
              sendLoginStatus={(data: { user?: boolean; role?: string }) => {
                if (data.user) {
                  setIsLoggedIn(true);
                  setRole(data.role || "");
                }
              }}
            />
          )
        }
      />

      <Route path="/forbidden" element={<ForbiddenPage />} />
      <Route
        path="/partner/ordercentral"
        element={
          isLoggedIn ? (
            <PartnerOrderCentralPage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/partner/support"
        element={
          isLoggedIn ? <PartnerSupportPage /> : <Navigate to="/login" replace />
        }
      />

      <Route
        path="/"
        element={
          isLoggedIn ? <LandingPage /> : <Navigate to="/login" replace />
        }
      >
        <Route index element={<LandingPageGrid />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="service" element={<ManualsPage />} />
        <Route path="ordercentral" element={<OrderCentral />} />
        <Route path="/suppliers" element={<Suppliers />} />
        <Route path="contacts" element={<TemporaryPage />} />
        <Route path="support" element={<SupportPage />} />
      </Route>

      <Route
        path="*"
        element={<Navigate to={isLoggedIn ? startPage : "/login"} replace />}
      />
    </Routes>
  );
};

export default Router;
