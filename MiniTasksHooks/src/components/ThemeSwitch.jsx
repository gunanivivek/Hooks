import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon } from "@fortawesome/free-solid-svg-icons";

import React, { useEffect, useState } from "react";

const ThemeSwitch = () => {
  const [themeMode, setThemeMode] = useState("light");

  let lightMode = () => {
    setThemeMode("light");
  };

  let darkMode = () => {
    setThemeMode("dark");
  };

  let switchTheme = () => {
    themeMode === "light" ? darkMode() : lightMode();
  };
  useEffect(() => {
    document.querySelector("html").classList.remove("light", "dark");
    document.querySelector("html").classList.add(themeMode);
    console.log("Theme changed to:", themeMode);
  }, [themeMode]);

  return (
    <>
      
        <div className="relative min-h-[60px]">
          <button
            className="absolute top-2 right-2 w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 flex items-center justify-center transition"
            onClick={switchTheme}
          >
            <FontAwesomeIcon icon={faMoon} />
          </button>
        </div>
        <div
          className={`flex justify-center mx-auto w-2xl rounded-full px-4 py-2 transition ${
            themeMode === "light"
              ? "bg-gray-100 text-gray-800"
              : "bg-gray-800 text-gray-100"
          }`}
        >
          The Theme is switched to another theme.
        </div>
      
    </>
  );
};

export default ThemeSwitch;
