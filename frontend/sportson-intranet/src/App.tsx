import { useState } from "react";
import LoginPage from "./components/loginpage/LoginPage";
import "./App.css";
import NewsView from "./components/NewsView/NewsView";
import LandingPage from "./components/LandingPage/Landingpage";

function App() {
	const [isLoggedIn, setIsLoggedIn] = useState(false);

	const handleLoggedInUI = (data: any) => {
		if (data.user) {
			setIsLoggedIn(!isLoggedIn);
		}
	};

	return (
		<>
			{!isLoggedIn ? (
				<LoginPage sendLoginStatus={handleLoggedInUI} />
			) : (
				<div>
					{" "}
					<LandingPage /> <NewsView />
				</div>
			)}
		</>
	);
}

export default App;
