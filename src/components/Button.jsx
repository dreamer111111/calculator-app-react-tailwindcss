import React from 'react';

const Button = ({ label, type = 'num', onClick, className = '' }) => {
  const styles = {
    num: "bg-key-num text-text-num shadow-[0_4px_0_0_var(--key-num-shadow)]",
    func: "bg-key-func text-white text-xl shadow-[0_4px_0_0_var(--key-func-shadow)] uppercase",
    accent: "bg-key-accent text-white shadow-[0_4px_0_0_var(--key-accent-shadow)] uppercase",
  };

  return (
    <button
      onClick={() => onClick(label)}
      className={`${styles[type]} ${className} py-4 rounded-lg font-bold text-3xl transition-all active:translate-y-1 active:shadow-none hover:brightness-125 cursor-pointer`}
    >
      {label === "*" ? "x" : label}
    </button>
  );
};

export default Button;