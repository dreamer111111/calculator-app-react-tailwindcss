import React from 'react';
import Button from "./Button";

const Keypad = ({ onButtonClick }) => {
  const buttons = [
    { label: "7", type: "num" }, { label: "8", type: "num" }, { label: "9", type: "num" }, { label: "DEL", type: "func" },
    { label: "4", type: "num" }, { label: "5", type: "num" }, { label: "6", type: "num" }, { label: "+", type: "num" },
    { label: "1", type: "num" }, { label: "2", type: "num" }, { label: "3", type: "num" }, { label: "-", type: "num" },
    { label: ".", type: "num" }, { label: "0", type: "num" }, { label: "/", type: "num" }, { label: "x", type: "num" },
    { label: "RESET", type: "func", className: "col-span-2" },
    { label: "=", type: "accent", className: "col-span-2" },
  ];

  return (
    <section className="bg-keypad-bg p-6 rounded-xl grid grid-cols-4 gap-4 md:gap-6">
      {buttons.map((btn) => (
        <Button key={btn.label} {...btn} onClick={onButtonClick} />
      ))}
    </section>
  );
};

export default Keypad;