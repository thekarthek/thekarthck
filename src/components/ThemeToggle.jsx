import { useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  const toggleTheme = () => {
    const newTheme = !dark;
    setDark(newTheme);

    document.body.style.background = newTheme
      ? "#000000"
      : "#ffffff";

    document.body.style.color = newTheme
      ? "#ffffff"
      : "#000000";
  };

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "10px 16px",
        borderRadius: "999px",
        border: "none",
        cursor: "pointer",
      }}
    >
      {dark ? "🌙" : "☀️"}
    </button>
  );
}