import "./ThemeToggle.css";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "./useTheme";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="theme_toggle"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title={theme === "light" ? "Dark Mode" : "Light Mode"}
    >
      {theme === "light" ? <FaMoon /> : <FaSun />}
    </button>
  );
}

export default ThemeToggle;
