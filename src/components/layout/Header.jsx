import React from "react";

const Header = ({title, userName}) => {
    return <header className="header-container">
        <h1>{title}</h1>
        <div className="user-section">
            {userName || "Guest"}
        </div>
    </header>
};

export default Header;