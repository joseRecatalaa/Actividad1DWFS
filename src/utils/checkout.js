// Cupones y códigos de descuentos disponibles para el Checkout del carrito
export const discountCodes = [
    {
        codigo: "LECTOR5",
        descuento: 5,
        descripcion: "5% de descuento para lectores frecuentes"
    },
    {
        codigo: "RELATOS10",
        descuento: 10,
        descripcion: "10% de descuento en tu compra"
    },
    {
        codigo: "BIENVENIDA15",
        descuento: 15,
        descripcion: "15% de descuento para nuevos usuarios"
    },
    {
        codigo: "ENVIOGRATIS",
        descuento: 0,
        descripcion: "Envío gratuito en tu pedido"
    }
]

export const shippingMethods = [
    {
        id: 1,
        tipo: "Estándar",
        coste: 3.95,
        descripcion: "Entrega en 3-5 días laborables"
    },
    {
        id: 2,
        tipo: "Express",
        coste: 6.95,
        descripcion: "Entrega en 1-2 días laborables"
    },
    {
        id: 3,
        tipo: "Recogida en tienda",
        coste: 0,
        descripcion: "Recoge tu pedido en nuestra tienda hoy mismo"
    }
]

export function calculateTotalPrice(subtotal, idShippingMethod, discountCode, hasPhysicalBooks = true) {
    const shippingMethod = shippingMethods.find(method => method.id === idShippingMethod);
    let shippingCost = shippingMethod ? shippingMethod.coste : 0;

    const discount = discountCodes.find(code => code.codigo === discountCode);
    const discountPercentage = discount ? discount.descuento : 0;

    // Envío gratuito para pedidos de 35 € o más con envío estándar
    if ((subtotal >= 35 && idShippingMethod === 1) || discountCode === "ENVIOGRATIS" || !hasPhysicalBooks) {
        shippingCost = 0;
    }

    const roundPrice = (value) => Math.round(value * 100) / 100;

    const discountPrice = roundPrice((subtotal * discountPercentage) / 100);
    const totalAfterDiscount = roundPrice(subtotal - discountPrice + shippingCost);

    return { subtotal: roundPrice(subtotal), shippingCost, discountPrice, totalAfterDiscount };
}