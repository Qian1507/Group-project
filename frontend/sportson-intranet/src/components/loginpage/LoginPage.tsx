import { useState } from "react";
import { useNavigate } from "react-router";
import "./styles/LoginPage_styles.css";

type LoginPageProps = {
	sendLoginStatus: (data: any) => void;
};

function LoginPage({ sendLoginStatus }: LoginPageProps) {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [loginMessage, setLoginMessage] = useState("");

	const navigate = useNavigate();

	const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			const res = await fetch("/api/login", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ email, password }),
			});

			const data = await res.json();

			if (data.success) {
				sendLoginStatus({
					user: true,
					role: data.role,
				});

				setEmail("");
				setPassword("");
				setLoginMessage("");

				if (data.role === "partner") {
					navigate("/ordercentral", { replace: true });
				} else {
					navigate("/", { replace: true });
				}
			} else {
				setEmail("");
				setPassword("");
				setLoginMessage("Fel lösenord eller epost");
			}
		} catch (err) {
			console.log("fail", err);
			setLoginMessage("Ett Fel inträffade, försök igen");
		}
	};

	return (
		<div className="login-component">
			<h1 className="h1-title">Sportson Intranät</h1>

			<div className="error-msg">
				{loginMessage && <span className="login-fail">{loginMessage}</span>}
			</div>

			<form onSubmit={handleLogin}>
				<div className="login-fields">
					<label className="login-label">Epost</label>
					<input
						className="login-inputs"
						type="email"
						autoComplete="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder="användare@sportson.se"
					/>

					<label className="login-label">Lösenord</label>
					<input
						className="login-inputs"
						type="password"
						autoComplete="current-password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						placeholder="lösenord"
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
