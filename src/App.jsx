import React, { useState, useEffect } from "react";
import ThemeSwitcher from "./components/ThemeSwitcher.jsx";
import Display from "./components/Display.jsx";
import Keypad from "./components/Keypad.jsx";
import { useCalculator } from "./hooks/UseCalculator.jsx";

function App() {
  const [theme, setTheme] = useState("1");
  const { displayValue, previousValue, operation, handleAction } = useCalculator();

  useEffect(() => {
  const handleKeyDown = (e) => {
    const key = e.key;
    if (/^[0-9]$/.test(key) || key === ".") {
      handleAction(key);
      return;
    }
    if (key === "Enter" || key === "=") {
      handleAction("=");
      return;
    }
    if (key === "Backspace") {
      handleAction("DEL");
      return;
    }
    if (key === "Escape") {
      handleAction("RESET");
      return;
    }
    if (["+", "-", "/", "*"].includes(key)) {
      handleAction(key === "*" ? "x" : key);
    }
  };
  // localStorage.setItem('theme', theme);

    document.documentElement.setAttribute("data-theme", theme);
  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
}, [handleAction, theme]);

  return (
    <main className="min-h-screen bg-main-bg flex justify-center items-center p-6 transition-colors duration-300">
      <div className="w-full max-w-135 flex flex-col gap-6">
        <header className="flex justify-between items-end text-text-main">
          <h1 className="text-3xl font-bold lowercase tracking-tighter">calc</h1>
          <ThemeSwitcher theme={theme} setTheme={setTheme} />
        </header>

        <Display 
          value={displayValue} 
          previousValue={previousValue} 
          operation={operation} 
        />
        
        <Keypad onButtonClick={handleAction} />
      </div>
    </main>
  );
}

export default App;