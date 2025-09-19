import React, { useRef, useEffect } from "react";

const AutoFocusInput = () => {
  const inputRef = useRef(null); // Step 1: Create a reference

  useEffect(() => {
    // Step 2: Focus the input when the component mounts
    inputRef.current.focus();
  }, []);

  return (
    <div className="max-w-md mx-auto mt-20 p-6 rounded-lg shadow-md bg-white dark:bg-gray-800">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
        Auto-Focused Input
      </h2>
      <input
        ref={inputRef}
        type="text"
        placeholder="Start typing..."
        className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
      />
    </div>
  );
};

export default AutoFocusInput;
