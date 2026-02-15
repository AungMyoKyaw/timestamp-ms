/**
 * Format a timestamp or natural language date
 * @param {string} input - Unix timestamp or natural language date string
 * @returns {{ unix: number | null, natural: string | null }}
 */
function formatTimestamp(input) {
  // Check if input is a Unix timestamp (numeric string)
  const isUnixTimestamp = /^[0-9]+$/.test(input);

  if (isUnixTimestamp) {
    const timestamp = parseInt(input, 10) * 1000;
    const date = new Date(timestamp);

    if (isNaN(date.getTime())) {
      return { unix: null, natural: null };
    }

    return {
      unix: parseInt(input, 10),
      natural: formatDate(date),
    };
  }

  // Try to parse as natural language date
  const parsedDate = new Date(decodeURIComponent(input));

  if (isNaN(parsedDate.getTime())) {
    return { unix: null, natural: null };
  }

  return {
    unix: Math.floor(parsedDate.getTime() / 1000),
    natural: formatDate(parsedDate),
  };
}

/**
 * Format a Date object to natural language string
 * @param {Date} date
 * @returns {string}
 */
function formatDate(date) {
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const month = months[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();

  return `${month} ${day}, ${year}`;
}

module.exports = formatTimestamp;
