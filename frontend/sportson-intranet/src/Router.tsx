import { Routes, Route, Navigate } from "react-router";
import LandingPage from "./components/LandingPage/Landingpage";
import ManualsPage from "./components/ManualsPage/Manuals";
import TemporaryPage from "./components/TemporaryPage/TemporaryPage";
import LoginPage from "./components/loginpage/LoginPage";
import LandingPageGrid from "./components/Grid/LandingPageGrid";
import SupportPage from "./components/SupportPage/SupportPage";
import Campaigns from "./components/Campaigns/Campaigns";
import Contacts from "./components/Contacts/Contacts";
import OrderCentral from "./components/OrderCentral/OrderCentral";
import Suppliers from "./components/Suppliers/Suppliers";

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
					<Route index element={<LandingPageGrid />} />
					<Route path="/campaigns" element={<Campaigns />} />
					<Route path="/service" element={<ManualsPage />} />
					<Route path="/ordercentral" element={<OrderCentral />} />
					<Route path="/suppliers" element={<Suppliers />} />
					<Route path="/contacts" element={<Contacts />} />
					<Route path="/support" element={<SupportPage />} />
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
