import { useLanguage } from "./ContextForLang/LanguageContext";

const translations = {
  en: {
    heading: "Welcome to our website!",
    message: "This site supports multiple languages.",
  },
  es: {
    heading: "¡Bienvenido a nuestro sitio web!",
    message: "Este sitio admite varios idiomas.",
  },
};

const MultiLanguage = () => {
  const { language, toggleLanguage } = useLanguage();
  const { heading, message } = translations[language];

  return (
    <div className="max-w-sm mx-auto mt-20 rounded-xl shadow-md bg-white dark:bg-gray-800 p-6 text-center text-black dark:text-white transition">
      <h1 className="text-xl font-bold mb-2">{heading}</h1>
      <p className="mb-4">{message}</p>
      <button
        onClick={toggleLanguage}
        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Switch to {language === "en" ? "Spanish" : "English"}
      </button>
    </div>
  );
};

export default MultiLanguage;