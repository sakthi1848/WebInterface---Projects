import { useState } from "react";
import "./Calculator.css";

const OPERATORS = new Set(["+", "-", "*", "/"]);

function evaluateExpression(expr) {
  const tokens = expr.match(/\d+(?:\.\d+)?|[+\-*/]/g);
  if (!tokens || tokens.join("") !== expr) {
    throw new Error("Invalid expression");
  }
  if (tokens.length === 0 || OPERATORS.has(tokens[0]) || OPERATORS.has(tokens[tokens.length - 1])) {
    throw new Error("Incomplete expression");
  }

  // First pass: * and /
  const stack = [Number(tokens[0])];
  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const nextNum = Number(tokens[i + 1]);
    if (!Number.isFinite(nextNum)) {
      throw new Error("Invalid number");
    }
    if (op === "*") {
      stack[stack.length - 1] *= nextNum;
    } else if (op === "/") {
      if (nextNum === 0) {
        throw new Error("Division by zero");
      }
      stack[stack.length - 1] /= nextNum;
    } else if (op === "+") {
      stack.push(nextNum);
    } else if (op === "-") {
      stack.push(-nextNum);
    }
  }

  const result = stack.reduce((sum, n) => sum + n, 0);
  if (!Number.isFinite(result)) {
    throw new Error("Invalid result");
  }
  return Number(result.toPrecision(12)).toString();
}

function Calculator() {
  const [display, setDisplay] = useState("");

  const handleClick = (value) => {
    setDisplay((prev) => {
      const base = prev === "Error" ? "" : prev;
      if (OPERATORS.has(value)) {
        if (!base) return "";
        const last = base[base.length - 1];
        if (OPERATORS.has(last)) {
          return base.slice(0, -1) + value;
        }
      }
      if (value === ".") {
        const currentSegment = base.split(/[+\-*/]/).pop();
        if (currentSegment.includes(".")) return base;
      }
      return base + value;
    });
  };

  const clearDisplay = () => {
    setDisplay("");
  };

  const calculate = () => {
    if (!display || display === "Error") return;
    try {
      setDisplay(evaluateExpression(display));
    } catch {
      setDisplay("Error");
    }
  };

  return (
    <div className="calculator">
      <input
        type="text"
        value={display}
        readOnly
        aria-label="Calculator display"
        className="display"
      />

      <div className="buttons">
        <button type="button" onClick={clearDisplay}>C</button>
        <button type="button" onClick={() => handleClick("/")}>÷</button>
        <button type="button" onClick={() => handleClick("*")}>×</button>
        <button type="button" onClick={() => handleClick("-")}>−</button>

        <button type="button" onClick={() => handleClick("7")}>7</button>
        <button type="button" onClick={() => handleClick("8")}>8</button>
        <button type="button" onClick={() => handleClick("9")}>9</button>
        <button type="button" onClick={() => handleClick("+")}>+</button>

        <button type="button" onClick={() => handleClick("4")}>4</button>
        <button type="button" onClick={() => handleClick("5")}>5</button>
        <button type="button" onClick={() => handleClick("6")}>6</button>
        <button type="button" onClick={() => handleClick(".")}>.</button>

        <button type="button" onClick={() => handleClick("1")}>1</button>
        <button type="button" onClick={() => handleClick("2")}>2</button>
        <button type="button" onClick={() => handleClick("3")}>3</button>
        <button type="button" onClick={calculate}>=</button>

        <button
          type="button"
          onClick={() => handleClick("0")}
          className="zero"
        >
          0
        </button>
      </div>
    </div>
  );
}

export default Calculator;
