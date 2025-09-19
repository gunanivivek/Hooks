import { useContext, createContext, useState } from "react";

const languageContext = createContext();

export const useLanguage = () => useContext(languageContext);

export const LanguageProvider = ({ children }) => {
  let [language, setLanguage] = useState("en");

  const toggleLanguage = () =>
    setLanguage((prev) => (prev === "en" ? "es" : "en"));

  return (
    <languageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </languageContext.Provider>
  );
};
