import { useState } from "react";

const BrokenTheming = () => {
    const [theme, setTheme] = useState<string>("light");

    return (
        <div
            role="checkbox"
            aria-checked={ theme === "dark" }
            onClick={ () => setTheme(theme === "light" ? "dark" : "light") }
        >
            Theme: { theme }
        </div>
    );
};

export default BrokenTheming;
