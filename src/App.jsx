import React, { useEffect, useState } from "react";
import Header from "./components/layout/Header";
import Counter from "./components/ui/Counter";
import ThemeToggle from "./components/ui/ThemeToggle";
import NameForm from "./components/ui/NameForm";

const App = () => {
  const [userName, setUserName] = useState(() => localStorage.getItem("userName") || "");

  useEffect(() => {
    localStorage.setItem("userName", userName);
  }, [userName]);

  return (
    <>
      <Header
        title="React App"
        userName={userName}
      />
      <Counter />
      <ThemeToggle />
      <NameForm
        userName={userName}
        setUserName={setUserName}
      />
    </>
  );
};

export default App;