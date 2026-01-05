const DisplayNepaliCurrency = (num) => {
  if (typeof num !== 'number') return 'Rs. 0';

  return `Rs. ${num.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
};

export default DisplayNepaliCurrency;
