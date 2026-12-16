export const formatPrice = (value) => Number(value).toLocaleString("es-CL");

export const capitalize = (text = "") =>
  text.charAt(0).toUpperCase() + text.slice(1);
