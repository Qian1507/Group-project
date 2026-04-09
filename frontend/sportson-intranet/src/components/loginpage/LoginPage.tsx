import { useState } from "react";

import "./styles/LoginPage_styles.css";

function LoginPage() {
	const [email, setEmail] = useState(String);
	const [password, setPassword] = useState(String);

	const handleLogin = async (e: any) => {
		e.preventDefault();

		try {
			const res = await fetch("http://localhost:5054/", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ email, password }),
			});

			const data = await res.json();

			if (data.success) {
				console.log("Login Ok");
			} else {
				console.log("Login fail");
			}
		} catch (err) {
			console.log("fail", err);
		}
	};
	return (
		<>
			<div className="login-component">
				<h1>Sportson Intranät</h1>
				<form onSubmit={handleLogin}>
					<div className="login-fields">
						<label className="">Email</label>
						<input onChange={(e) => setEmail(e.target.value)} />
						<label className="">Password</label>
						<input onChange={(e) => setPassword(e.target.value)} />
					</div>
					<button type="submit">Logga in</button>
				</form>
			</div>
		</>
	);
}

export default LoginPage;
