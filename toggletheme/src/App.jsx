import { useState } from "react";
import "./App.css";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const isDark = theme === "dark";

  return (
    <div className={isDark ? "dark" : "light"}>
      <div className="theme-container">
        <h1>Theme Toggle</h1>
        <p>Switch between light and dark mode</p>
        <button onClick={toggleTheme}>
          Switch to {isDark ? "Light" : "Dark"} Mode
        </button>
      </div>
    </div>
  );
}

export default App;
