import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router";
import LandingPage from "./components/LandingPage/Landingpage";
import ManualsPage from "./components/ManualsPage/Manuals";
import TemporaryPage from "./components/TemporaryPage/TemporaryPage";
import LoginPage from "./components/loginpage/LoginPage";
import LandingPageGrid from "./components/Grid/LandingPageGrid";
import SupportPage from "./components/SupportPage/SupportPage";
import OrderCentral from "./components/OrderCentral/OrderCentral";
import ForbiddenPage from "./components/ForbiddenPage/ForbiddenPage";
import { checkLoginStatus } from "./utils/auth";

type RouterProps = {
	isLoggedIn: boolean;
	setIsLoggedIn: (v: boolean) => void;
};

const Router = ({ isLoggedIn, setIsLoggedIn }: RouterProps) => {
	const location = useLocation();
	const [isCheckingLogin, setIsCheckingLogin] = useState(true);

	useEffect(() => {
		const checkAuth = async () => {
			setIsCheckingLogin(true);

			const loggedIn = await checkLoginStatus();

			setIsLoggedIn(loggedIn);
			setIsCheckingLogin(false);
		};

		checkAuth();
	}, [location.pathname, setIsLoggedIn]);

	if (isCheckingLogin) {
		return <div>Loading...</div>;
	}

	return (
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
				<Route path="campaigns" element={<TemporaryPage />} />
				<Route path="service" element={<ManualsPage />} />
				<Route path="ordercentral" element={<OrderCentral />} />
				<Route path="suppliers" element={<TemporaryPage />} />
				<Route path="contacts" element={<TemporaryPage />} />
				<Route path="support" element={<SupportPage />} />
			</Route>
			<Route path="/forbidden" element={<ForbiddenPage />} />
			<Route
				path="*"
				element={<Navigate to={isLoggedIn ? "/" : "/login"} replace />}
			/>
		</Routes>
	);
};

export default Router;