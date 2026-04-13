import { useState } from "react";
import "./styles/LoginPage_styles.css";

function LoginPage() {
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
      console.log(res);

      const data = await res.json();

      if (data.success) {
        console.log("Login Ok");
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
      <h1>Sportson Intranet</h1>
      <form onSubmit={handleLogin}>
        <div className="login-fields">
          {loginMessage && <span className="login-fail">{loginMessage}</span>}
          <label className="label">Email</label>
          <input
            type="text"
            autoComplete="current-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@sportson.se"
          />
          <label className="label">Password</label>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
          />
          <button type="submit">Logga in</button>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;
