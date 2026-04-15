import { useState } from "react";
import LoginPage from "./components/loginpage/LoginPage";
import "./App.css";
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
					<LandingPage />
				</div>
			)}
		</>
	);
}

export default App;
