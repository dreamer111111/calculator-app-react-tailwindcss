import { useState } from "react";

export function useCalculator() {
  const [current, setCurrent] = useState("0");
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [overwrite, setOverwrite] = useState(false);

  // Helper function to perform the math
  const calculate = (cVal, pVal, operation) => {
    const c = parseFloat(cVal);
    const p = parseFloat(pVal);
    if (isNaN(c) || isNaN(p)) return "0";

    let result = 0;
    if (operation === "+") result = p + c;
    else if (operation === "-") result = p - c;
    else if (operation === "x") result = p * c;
    else if (operation === "/") result = c === 0 ? "Error" : p / c;
    
    return parseFloat(result.toFixed(10)).toString();
  };

  const handleAction = (label) => {
    // 1. Handle Numbers and Decimals
    if (!isNaN(label) || label === ".") {
      if (overwrite) {
        setCurrent(label);
        setOverwrite(false);
        return;
      }
      if (label === "." && current.includes(".")) return;
      setCurrent(current === "0" ? label : current + label);
    }

    // 2. Handle Operators (+, -, x, /)
    else if (["+", "-", "x", "/"].includes(label)) {
      if (current === "0" && prev === null) return;

      if (prev === null) {
        setPrev(current);
        setOp(label);
        setOverwrite(true);
      } else {
        // If chaining (e.g., 5 + 5 +), calculate the intermediate result
        const result = calculate(current, prev, op);
        setPrev(result);
        setCurrent(result); // Show result, but next typing overwrites it
        setOp(label);
        setOverwrite(true);
      }
    }

    // 3. Handle Delete
    else if (label === "DEL") {
      if (overwrite) return;
      setCurrent(current.length > 1 ? current.slice(0, -1) : "0");
    }

    // 4. Handle Reset
    else if (label === "RESET") {
      setCurrent("0");
      setPrev(null);
      setOp(null);
      setOverwrite(false);
    }

    // 5. Handle Equals
    else if (label === "=") {
      if (!op || prev === null) return;
      const finalResult = calculate(current, prev, op);
      setCurrent(finalResult);
      setPrev(null);
      setOp(null);
      setOverwrite(true);
    }
  };

  return {
    displayValue: current,
    previousValue: prev,
    operation: op,
    handleAction,
  };
}