import React, { useState, useMemo, useCallback } from "react";

const SumOfSquares = () => {
  const [numbers, setNumbers] = useState([1, 2, 3]);

  // 🔁 useMemo: calculate sum of squares only when numbers change
  const sumOfSquares = useMemo(() => {
    console.log("Calculating sum of squares...");
    return numbers.reduce((sum, num) => sum + num * num, 0);
  }, [numbers]);

  // 🔁 useCallback: memoize addNumber function
  const addNumber = useCallback(() => {
    const newNumber = Math.floor(Math.random() * 10) + 1;
    setNumbers((prev) => [...prev, newNumber]);
  }, []);

  // 🔁 useCallback: memoize clearList function
  const clearList = useCallback(() => {
    setNumbers([]);
  }, []);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-800 rounded shadow">
      <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">
        Sum of Squares Calculator
      </h2>

      <div className="mb-4">
        <p className="text-gray-700 dark:text-gray-200">Numbers:</p>
        <div className="flex flex-wrap gap-2 mt-2">
          {numbers.map((num, idx) => (
            <span
              key={idx}
              className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
            >
              {num}
            </span>
          ))}
        </div>
      </div>

      <p className="mb-4 text-gray-800 dark:text-gray-100">
        Sum of squares: <strong>{sumOfSquares}</strong>
      </p>

      <div className="flex gap-4">
        <button
          onClick={addNumber}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
        >
          Add Random Number
        </button>
        <button
          onClick={clearList}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Clear List
        </button>
      </div>
    </div>
  );
};

export default SumOfSquares;
