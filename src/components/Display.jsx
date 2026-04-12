import React from 'react';

const Display = ({ value, previousValue, operation }) => {
  const formatValue = (val) => {
    if (!val || val === "Error") return val || "0";
    const [integer, decimal] = val.split('.');
    const formattedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return decimal !== undefined ? `${formattedInteger}.${decimal}` : formattedInteger;
  };

  return (
    <div className="bg-screen-bg p-6 md:p-8 rounded-xl text-right flex flex-col justify-end min-h-25 md:min-h-31.25 transition-all">
      {/* History Line */}
      <div className="text-sm md:text-base font-bold text-text-main/60 h-6 tracking-widest uppercase mb-1">
        {previousValue !== null && `${formatValue(previousValue)} ${operation}`}
      </div>

      {/* Main Display */}
      <div className="text-4xl md:text-5xl font-bold text-text-main overflow-hidden truncate">
        {formatValue(value)}
      </div>
    </div>
  );
};

export default Display;