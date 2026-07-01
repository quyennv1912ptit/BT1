import React, { useLayoutEffect, useState } from "react";

const ThemeToggle = () => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const savedIsDarkMode = localStorage.getItem("isDarkMode");
        return savedIsDarkMode == "true";
    });

    useLayoutEffect(() => {
        localStorage.setItem("isDarkMode", isDarkMode);

        if (isDarkMode) {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }

    }, [isDarkMode]);

    return (
        <div className="theme-toggle-container">
            <label style={{cursor:"pointer"}}>
                <input
                    type="checkbox"
                    checked={isDarkMode}
                    onChange={e => setIsDarkMode(e.target.checked)}
                />
                Dark Mode
            </label>
        </div>
    );
};

export default ThemeToggle;