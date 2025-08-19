import { useState } from "react";

const FixedTheming = () => {
    const [theme, setTheme] = useState<"light" | "dark">(() =>
        window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    );

    const handleClick = () => {
        const newTheme = theme === "light" ? "dark" : "light";

        setTheme(newTheme);

        document.documentElement.classList.toggle("dark", newTheme === "dark");
        localStorage.setItem("theme", newTheme);
    };

    return (
        <button
            className="px-3 py-1 border rounded"
            aria-label={ `Switch to ${ theme === "light" ? "dark" : "light" } mode` }
            type="button"
            onClick={ handleClick }
        >
            { theme === "light" ? "☀️ Light" : "🌙 Dark" }
        </button>
    );
};

export default FixedTheming;
