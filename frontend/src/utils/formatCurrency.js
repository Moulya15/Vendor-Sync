// // Currency formatting utilities
// export const formatCurrency = (amount, currency = 'INR', locale = 'en-IN') => {
//   if (amount === null || amount === undefined) return '';

//   try {
//     return new Intl.NumberFormat(locale, {
//       style: 'currency',
//       currency,
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 2
//     }).format(amount);
//   } catch (error) {
//     // Fallback formatting
//     return `₹${parseFloat(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
//   }
// };

// export const formatNumber = (number, locale = 'en-IN') => {
//   if (number === null || number === undefined) return '';

//   return new Intl.NumberFormat(locale).format(number);
// };

// export const parseCurrency = (currencyString) => {
//   if (!currencyString) return 0;

//   // Remove currency symbols and convert to number
//   const cleaned = currencyString.replace(/[₹$,\s]/g, '');
//   return parseFloat(cleaned) || 0;
// };

// export const calculateSubtotal = (items) => {
//   return items.reduce((total, item) => {
//     return total + (item.price * item.quantity);
//   }, 0);
// };

// export const calculateTax = (subtotal, taxRate = 0.18) => {
//   return subtotal * taxRate;
// };

// export const calculateTotal = (subtotal, tax = 0, discount = 0, deliveryFee = 0) => {
//   return subtotal + tax + deliveryFee - discount;
// };

// export const formatPercentage = (value, decimals = 1) => {
//   if (value === null || value === undefined) return '';

//   return `${(value * 100).toFixed(decimals)}%`;
// };






// Currency formatting utilities

// export const formatCurrency = (amount, currency = 'INR', locale = 'en-IN') => {
//   if (amount === null || amount === undefined) return '';
//   try {
//     return new Intl.NumberFormat(locale, {
//       style: 'currency',
//       currency,
//       minimumFractionDigits: 0,
//       maximumFractionDigits: 2,
//     }).format(amount);
//   } catch (error) {
//     // Fallback formatting
//     return `₹${parseFloat(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}`;
//   }
// };

// export const formatNumber = (number, locale = 'en-IN') => {
//   if (number === null || number === undefined) return '';
//   return new Intl.NumberFormat(locale).format(number);
// };

// export const parseCurrency = (currencyString) => {
//   if (!currencyString) return 0;
//   // Remove currency symbols and convert to number
//   const cleaned = currencyString.replace(/[₹$,\s]/g, '');
//   return parseFloat(cleaned) || 0;
// };

// export const calculateSubtotal = (items) => {
//   return items.reduce((total, item) => {
//     return total + item.price * item.quantity;
//   }, 0);
// };

// export const calculateTax = (subtotal, taxRate = 0.18) => {
//   return subtotal * taxRate;
// };

// export const calculateTotal = (subtotal, tax = 0, discount = 0, deliveryFee = 0) => {
//   return subtotal + tax + deliveryFee - discount;
// };

// export const formatPercentage = (value, decimals = 1) => {
//   if (value === null || value === undefined) return '';
//   return `${(value * 100).toFixed(decimals)}%`;
// };











export const formatCurrency = (amount, currency = "INR", locale = "en-IN") => {
  if (amount === null || amount === undefined) return "";
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch (error) {
    return `₹${parseFloat(amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}`;
  }
};

export const formatNumber = (number, locale = "en-IN") => {
  if (number === null || number === undefined) return "";
  return new Intl.NumberFormat(locale).format(number);
};

export const parseCurrency = (currencyString) => {
  if (!currencyString) return 0;
  const cleaned = currencyString.replace(/[₹$,\s]/g, "");
  return parseFloat(cleaned);
};

export const calculateSubtotal = (items) => {
  return items.reduce((total, item) => total + item.price * item.quantity, 0);
};

export const calculateTax = (subtotal, taxRate = 0.18) => {
  return subtotal * taxRate;
};

export const calculateTotal = (subtotal, tax = 0, discount = 0, deliveryFee = 0) => {
  return subtotal + tax + deliveryFee - discount;
};

export const formatPercentage = (value, decimals = 1) => {
  if (value === null || value === undefined) return "";
  return `${(value * 100).toFixed(decimals)}%`;
};
