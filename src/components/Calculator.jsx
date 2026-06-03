import { useState, useEffect } from "react";
import Button from "./Button";
import History from "./History";
import { evaluate } from "mathjs";

function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const [history, setHistory] = useState(() => {
    const savedHistory = localStorage.getItem("calcHistory");

    return savedHistory
      ? JSON.parse(savedHistory)
      : [];
  });

  const [darkMode, setDarkMode] = useState(true);

  const buttons = [
    "C",
    "DEL",
    "(",
    ")",
    "/",

    "7",
    "8",
    "9",
    "*",

    "4",
    "5",
    "6",
    "-",

    "1",
    "2",
    "3",
    "+",

    "0",
    ".",
    "%",
    "=",
  ];

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
      setResult("");
      return;
    }

    if (value === "DEL") {
      setInput((prev) => prev.slice(0, -1));
      return;
    }

    if (value === "=") {
      try {
        const calculationResult =
  evaluate(input).toString();

        const time =
  new Date().toLocaleTimeString();

setHistory((prev) => [
  `${input} = ${calculationResult} (${time})`,
  ...prev.slice(0, 9),
]);

        setResult(calculationResult);
      } catch (error) {
  console.error(error);

  setResult("Invalid Expression");
}
      return;
    }

    setResult("");
    setInput((prev) => prev + value);
  };

  const clearHistory = () => {
    setHistory([]);
  };

  // Save History
  useEffect(() => {
    localStorage.setItem(
      "calcHistory",
      JSON.stringify(history)
    );
  }, [history]);

  // Keyboard Support
  useEffect(() => {
    const handleKeyDown = (e) => {
      const allowedKeys =
        "0123456789+-*/.=()%";

      if (allowedKeys.includes(e.key)) {
        handleClick(e.key);
      }

      if (e.key === "Enter") {
        handleClick("=");
      }

      if (e.key === "Backspace") {
        setInput((prev) => prev.slice(0, -1));
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
  }, [input]);

  return (
    <div
      className={`calculator-container ${
        darkMode ? "dark" : "light"
      }`}
    >
      <div className="calculator">
        <div className="calculator-header">
          <h2>Calculator Pro</h2>

          <button
            className="theme-toggle"
            onClick={() =>
              setDarkMode(!darkMode)
            }
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <div className="display">
  <div className="previous-input">
    {input}
  </div>

  <div className="current-input">
    {result || "0"}
  </div>
</div>

        <div className="buttons">
          {buttons.map((btn, index) => (
            <Button
              key={index}
              value={btn}
              onClick={handleClick}
              className={
                btn === "="
                  ? "equal"
                  : btn === "C"
                  ? "clear"
                  : btn === "DEL"
                  ? "delete"
                  : ""
              }
            />
          ))}
        </div>
      </div>

      <History
        history={history}
        clearHistory={clearHistory}
      />
    </div>
  );
}

export default Calculator;