export const convertDateAndTime = (timeString, dateRequired = true, timeRequired = true) => {
  if (!timeString) return "N/A";
  
  const date = new Date(timeString);

  const dateStr = date.toLocaleDateString("en-GB");
  const timeStr = date.toLocaleTimeString("en-GB", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  if (dateRequired && timeRequired) {
    return `${dateStr}, ${timeStr}`;
  } else if (dateRequired && !timeRequired) {
    return dateStr;
  } else if (!dateRequired && timeRequired) {
    return timeStr;
  } else {
    return `${dateStr}, ${timeStr}`;
  }
}

export const toDecimalPlaces = (num, decimalPlaces) => {
  return Number(num.toFixed(decimalPlaces));
}

export const toCapitalized = (str) => {
  if (!str) return "";
  return str.toUpperCase();
}