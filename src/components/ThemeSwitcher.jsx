import React from "react";

const ThemeSwitcher = ({ theme, setTheme }) => {
  const toggleTheme = () => {
    if (theme === "1") setTheme("2");
    else if (theme === "2") setTheme("3");
    else setTheme("1");
  };

  const ballPosition = {
    "1": "translate-x-0",
    "2": "translate-x-5",
    "3": "translate-x-10",
  };

  return (
    <div className="flex items-end gap-6">
      <span className="text-xs uppercase font-bold mb-1 tracking-widest">Theme</span>
      <div className="flex flex-col items-center gap-1">
        <div className="flex justify-between w-full px-2 text-xs font-bold">
          <span>1</span><span>2</span><span>3</span>
        </div>
        <button 
          onClick={toggleTheme}
          className="w-16 h-7 bg-toggle-bg rounded-full p-1 relative flex items-center cursor-pointer"
        >
          <div className={`w-4 h-4 bg-key-accent rounded-full transition-all duration-200 ${ballPosition[theme]}`} />
        </button>
      </div>
    </div>
  );
};

export default ThemeSwitcher;