import { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount((prev) => prev + 1);
  };

  const decrease = () => {
    setCount((prev) => prev - 1);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
        Counter
      </h1>
      <div className="text-center mb-6">
        <span className="text-6xl font-bold text-blue-600">{count}</span>
      </div>
      <div className="flex gap-4 justify-center">
        <button
          onClick={decrease}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200"
          aria-label="Decrease counter"
        >
          Decrease
        </button>
        <button
          onClick={increase}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200"
          aria-label="Increase counter"
        >
          Increase
        </button>
      </div>
    </div>
  );
};

export default Counter;
