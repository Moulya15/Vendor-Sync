// // Date formatting utilities
// export const formatDate = (date, format = 'default') => {
//   if (!date) return '';

//   const d = new Date(date);

//   if (isNaN(d.getTime())) return '';

//   const options = {
//     default: {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     },
//     long: {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     },
//     short: {
//       month: 'short',
//       day: 'numeric'
//     },
//     time: {
//       hour: '2-digit',
//       minute: '2-digit'
//     },
//     dateTime: {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     }
//   };

//   return d.toLocaleDateString('en-US', options[format] || options.default);
// };

// export const formatRelativeTime = (date) => {
//   if (!date) return '';

//   const now = new Date();
//   const d = new Date(date);
//   const diffMs = now - d;
//   const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
//   const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
//   const diffMinutes = Math.floor(diffMs / (1000 * 60));

//   if (diffMinutes < 1) return 'Just now';
//   if (diffMinutes < 60) return `${diffMinutes} minutes ago`;
//   if (diffHours < 24) return `${diffHours} hours ago`;
//   if (diffDays === 1) return 'Yesterday';
//   if (diffDays < 7) return `${diffDays} days ago`;

//   return formatDate(date);
// };

// export const isToday = (date) => {
//   if (!date) return false;

//   const today = new Date();
//   const d = new Date(date);

//   return today.toDateString() === d.toDateString();
// };

// export const isFutureDate = (date) => {
//   if (!date) return false;

//   const now = new Date();
//   const d = new Date(date);

//   return d > now;
// };

// export const addDays = (date, days) => {
//   const result = new Date(date);
//   result.setDate(result.getDate() + days);
//   return result;
// };

// export const getMinPickupTime = () => {
//   const now = new Date();
//   now.setHours(now.getHours() + 1); // Minimum 1 hour from now
//   return now.toISOString().slice(0, 16); // Format for datetime-local input
// };












// Date formatting utilities

// export const formatDate = (date, format = 'default') => {
//   if (!date) return '';
//   const d = new Date(date);
//   if (isNaN(d.getTime())) return '';
//   const options = {
//     default: { year: 'numeric', month: 'short', day: 'numeric' },
//     long: { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' },
//     short: { month: 'short', day: 'numeric' },
//     time: { hour: '2-digit', minute: '2-digit' },
//     dateTime: { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' },
//   };
//   return d.toLocaleDateString('en-US', options[format] || options.default);
// };

// export const formatRelativeTime = (date) => {
//   if (!date) return '';
//   const now = new Date();
//   const d = new Date(date);
//   const diffMs = now - d;
//   const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
//   const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
//   const diffMinutes = Math.floor(diffMs / (1000 * 60));
//   if (diffMinutes < 1) return 'Just now';
//   if (diffMinutes < 60) return `${diffMinutes} minutes ago`;
//   if (diffHours < 24) return `${diffHours} hours ago`;
//   if (diffDays === 1) return 'Yesterday';
//   if (diffDays < 7) return `${diffDays} days ago`;
//   return formatDate(date);
// };

// export const isToday = (date) => {
//   if (!date) return false;
//   const today = new Date();
//   const d = new Date(date);
//   return today.toDateString() === d.toDateString();
// };

// export const isFutureDate = (date) => {
//   if (!date) return false;
//   const now = new Date();
//   const d = new Date(date);
//   return d > now;
// };

// export const addDays = (date, days) => {
//   const result = new Date(date);
//   result.setDate(result.getDate() + days);
//   return result;
// };

// export const getMinPickupTime = () => {
//   const now = new Date();
//   now.setHours(now.getHours() + 1); // Minimum 1 hour from now
//   return now.toISOString().slice(0, 16); // Format for datetime-local input
// };











// Date formatting utilities

export const formatDate = (date, format = 'default') => {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';

  const options = {
    default: { year: 'numeric', month: 'short', day: 'numeric' },
    long: { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' },
    short: { month: 'short', day: 'numeric' },
    time: { hour: '2-digit', minute: '2-digit' },
    dateTime: { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' },
  };

  return d.toLocaleDateString('en-US', options[format] || options.default);
};

export const formatRelativeTime = (date) => {
  if (!date) return '';
  const now = new Date();
  const d = new Date(date);
  const diffMs = now - d;
  const diffDays = Math.floor(diffMs / (1000*60*60*24));
  const diffHours = Math.floor(diffMs / (1000*60*60));
  const diffMinutes = Math.floor(diffMs / (1000*60));

  if (diffMinutes < 1) return 'Just now';
  if (diffMinutes < 60) return `${diffMinutes} minutes ago`;
  if (diffHours < 24) return `${diffHours} hours ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;

  return formatDate(date);
};

export const isToday = (date) => {
  if (!date) return false;
  const today = new Date();
  const d = new Date(date);
  return today.toDateString() === d.toDateString();
};

export const isFutureDate = (date) => {
  if (!date) return false;
  const now = new Date();
  const d = new Date(date);
  return d > now;
};

export const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const getMinPickupTime = () => {
  const now = new Date();
  now.setHours(now.getHours() + 1); // Minimum 1 hour from now
  return now.toISOString().slice(0,16); // Format for datetime-local input
};
