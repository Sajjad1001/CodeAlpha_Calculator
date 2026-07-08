import React, { useState } from "react";
import "./Calculator.css";

export default function Calculator() {
  const [input, setInput] = useState("");
  const operators = ["+", "-", "*", "/"];

  const addValue = (value) => {
    const lastchar = input.slice(-1);
    if (operators.includes(value)) {
      if (input === "") {
        return;
      }
      if (operators.includes(lastchar)) {
        setInput(input.slice(0, -1) + value);
        return;
      }
    }
    setInput(input + value);
  };

  const clear = () => {
    setInput("");
  };

  // NEW: deletes only the last character
  const deleteLast = () => {
    setInput(input.slice(0, -1));
  };

  const calculate = () => {
    setInput(String(eval(input)));
  };

  return (
    <div className="calculator">
      <input value={input} readOnly />

      <div className="buttons">
        <button onClick={() => addValue("1")}>1</button>
        <button onClick={() => addValue("2")}>2</button>
        <button onClick={() => addValue("3")}>3</button>
        <button onClick={() => addValue("+")}>+</button>

        <button onClick={() => addValue("4")}>4</button>
        <button onClick={() => addValue("5")}>5</button>
        <button onClick={() => addValue("6")}>6</button>
        <button onClick={() => addValue("-")}>-</button>

        <button onClick={() => addValue("7")}>7</button>
        <button onClick={() => addValue("8")}>8</button>
        <button onClick={() => addValue("9")}>9</button>
        <button onClick={() => addValue("*")}>×</button>

        <button onClick={() => addValue("0")}>0</button>
        <button onClick={clear}>C</button>
        <button onClick={calculate}>=</button>
        <button onClick={() => addValue("/")}>÷</button>

        {/* NEW: delete button */}
        <button onClick={deleteLast}>DEL</button>
      </div>
    </div>
  );
}
