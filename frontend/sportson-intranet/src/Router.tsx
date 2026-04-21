import { Routes, Route, Navigate } from "react-router";
import LandingPage from "./components/LandingPage/Landingpage";
import NewsView from "./components/NewsView/NewsView";
import ManualsPage from "./components/ManualsPage/Manuals";
import TemporaryPage from "./components/TemporaryPage/TemporaryPage";
import LoginPage from "./components/loginpage/LoginPage";

type RouterProps = {
  isLoggedIn: boolean;
  setIsLoggedIn: (v: boolean) => void;
};

const Router = ({ isLoggedIn, setIsLoggedIn }: RouterProps) => {
  return (
    <>
      <Routes>
        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <LoginPage
                sendLoginStatus={(data: { user?: boolean }) => {
                  if (data.user) setIsLoggedIn(true);
                }}
              />
            )
          }
        />
        <Route
          path="/"
          element={
            isLoggedIn ? <LandingPage /> : <Navigate to="/login" replace />
          }
        >
          <Route index element={<NewsView />} />
          <Route path="/campaigns" element={<TemporaryPage />} />
          <Route path="/service" element={<ManualsPage />} />
          <Route path="/ordercentral" element={<TemporaryPage />} />
          <Route path="/suppliers" element={<TemporaryPage />} />
          <Route path="/contacts" element={<TemporaryPage />} />
        </Route>
        <Route
          path="*"
          element={<Navigate to={isLoggedIn ? "/" : "/login"} replace />}
        />
      </Routes>
    </>
  );
};

export default Router;
