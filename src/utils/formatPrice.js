const formatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

export const formatPrice = (price) => formatter.format(price);
