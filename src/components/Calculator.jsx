import { useState, useEffect } from "react";
import Button from "./Button";
import History from "./History";

function Calculator() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);

  const buttons = [
    "C",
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
      return;
    }

    if (value === "=") {
      try {
        const result = eval(input).toString();

        setHistory((prev) => [
          `${input} = ${result}`,
          ...prev,
        ]);

        setInput(result);
      } catch {
        setInput("Error");
      }

      return;
    }

    setInput((prev) => prev + value);
  };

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
    <div className="calculator-container">

      <div className="calculator">

        <div className="display">
          {input || "0"}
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
                  : ""
              }
            />
          ))}
        </div>
      </div>

      <History history={history} />
    </div>
  );
}

export default Calculator;