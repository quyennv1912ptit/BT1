import React, { useEffect, useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(() => {
        const savedCount = localStorage.getItem("count");
        return savedCount ? Number(savedCount) : 0;
    });

    const increaseOnclick = () => {
        setCount(prev => prev + 1);
    };

    const decreaseOnclick = () => {
        setCount(prev => prev - 1);
    };

    useEffect(() => {
        localStorage.setItem("count", count);
    }, [count]);

    return (
        <div className="counter-container">
            <div>Current count value: {count}</div>
            <button onClick={increaseOnclick}>Increase</button>
            <button onClick={decreaseOnclick}>Decrease</button>
        </div>
    );
};

export default Counter;