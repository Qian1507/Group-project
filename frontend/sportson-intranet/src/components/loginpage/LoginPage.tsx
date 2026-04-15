import { useState } from "react";
import "./styles/LoginPage_styles.css";

type LoginPageProps = {
	sendLoginStatus: (data: any) => void;
};

function LoginPage({ sendLoginStatus }: LoginPageProps) {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loginMessage, setLoginMessage] = useState("");

	const handleLogin = async (e: any) => {
		e.preventDefault();

		try {
			const res = await fetch("http://localhost:5033/api/login", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ email, password }),
			});

			const data = await res.json();

			if (data.success) {
				console.log(data);
				console.log("Login Ok");

				sendLoginStatus({ user: true });
				setEmail("");
				setPassword("");
				if (loginMessage) {
					setLoginMessage("");
				}
				alert("User logged in successfully");
			} else {
				console.log("Login fail");
				setEmail("");
				setPassword("");
				setLoginMessage("Wrong email or password");
			}
		} catch (err) {
			console.log("fail", err);
			setLoginMessage("An error occurred, try again");
		}
	};

	return (
		<div className="login-component">
			<h1 className="h1-title">Sportson Intranet</h1>
			<div className="error-msg">
				{loginMessage && (
					<span className="login-fail">{loginMessage}</span>
				)}{" "}
			</div>
			<form onSubmit={handleLogin}>
				<div className="login-fields">
					<label className="login-label">Email</label>
					<input
						className="login-inputs"
						type="text"
						autoComplete="current-email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder="user@sportson.se"
					/>
					<label className="login-label">Password</label>
					<input
						className="login-inputs"
						type="password"
						autoComplete="current-password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder="password"
					/>
					<button className="login-btn" type="submit">
						Logga in
					</button>
				</div>
			</form>
		</div>
	);
}

export default LoginPage;
