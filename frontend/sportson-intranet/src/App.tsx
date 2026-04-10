import LoginPage from "./components/loginpage/LoginPage";
import "./App.css";
import NewsView from "./components/NewsView/NewsView";
import LandingPage from "./components/LandingPage/Landingpage";

function App() {
  return (
    <>
      <h1>Sportson</h1>
      <LandingPage />
      <LoginPage />
      <NewsView />
    </>
  );
}

export default App;
