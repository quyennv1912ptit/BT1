import React from "react";

const NameForm = ({ userName, setUserName }) => {
    return (
        <div className="name-form-container">
            <label>
                <input
                    type="text"
                    value={userName}
                    onChange={e => setUserName(e.target.value)}
                />
                Your Name
            </label>
        </div>
    )
};

export default NameForm;