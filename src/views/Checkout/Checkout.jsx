import { Fragment, startTransition, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import { useAuth } from "../../context/AuthContext";
import { useOrders } from "../../hooks/useOrders.js";
import { formatPrice } from "../../utils/formatPrice.js";
import { shippingMethods, discountCodes, calculateTotalPrice } from "../../utils/checkout.js";
import styles from "./Checkout.module.css";

export default function Checkout() {
    const { items, totalPrice, clearCarrito } = useCarrito();
    const { user } = useAuth();
    const { addOrder } = useOrders();
    const navigate = useNavigate();
    const [discountCode, setDiscountCode] = useState("");
    const [discountError, setDiscountError] = useState("");
    const [discountApplied, setDiscountApplied] = useState(null);
    const hasPhysicalBooks = items.some(item => item.formato?.toLowerCase() === "físico");

    const [delivery, setDelivery] = useState(
        {
            nombre: user?.nombre || "",
            apellidos: user?.apellidos || "",
            telefono: user?.telefono || "",
            calle: user?.direccion?.calle || "",
            ciudad: user?.direccion?.ciudad || "",
            cp: user?.direccion?.cp || "",
            pais: user?.direccion?.pais || "",
        }
    );

    const [shippingMethod, setShippingMethod] = useState(1); // Por defecto, seleccionamos el método de envío "Estándar"

    const { subtotal, shippingCost, discountPrice, totalAfterDiscount } = calculateTotalPrice(totalPrice, shippingMethod, discountApplied?.codigo, hasPhysicalBooks);

    // Función para manejar los cambios en los campos del formulario de entrega
    const handleDeliveryChange = (e) => {
        const { name, value } = e.target;
        setDelivery(prevState => ({ ...prevState, [name]: value }));
    };

    // Función para aplicar el código de descuento
    const handleApplyDiscount = () => {
        const discount = discountCodes.find(c => c.codigo === discountCode.trim().toUpperCase());
        if (!discount) {
            setDiscountApplied(null);
            setDiscountError("Código de descuento inválido");
            return;
        }
        if (discount.codigo === "ENVIOGRATIS" && !hasPhysicalBooks) {
            setDiscountApplied(null);
            setDiscountError("Este cupón solo aplica a pedidos con libros físicos");
            return;
        }
        setDiscountApplied(discount);
        setDiscountError("");
    };

    // Función para manejar el envío del formulario de checkout
    const handleSubmit = (e) => {
        e.preventDefault();
        const selectedShipping = shippingMethods.find(method => method.id === shippingMethod);
        const metodoEnvio = hasPhysicalBooks ? (selectedShipping?.tipo || "Estándar") : "Digital";

        const createdOrder = addOrder({
            user: {
                id: user.id,
                email: user.email,
                nombre: user.nombre,
                apellidos: user.apellidos,
            },
            books: items.map(({ id, titulo, autor, formato, precio, quantity }) => ({
                id,
                titulo,
                autor,
                formato,
                precio,
                cantidad: quantity,
            })),
            cuponDescuento: discountApplied ? discountApplied.codigo : null,
            datosEntrega: { ...delivery },
            metodoEnvio,
            subtotal,
            envio: shippingCost,
            total: totalAfterDiscount,
        });

        const orderLabel = createdOrder ? ` #${String(createdOrder.id).padStart(4, "0")}` : "";
        window.alert(`¡Pedido${orderLabel} confirmado! Total: ${formatPrice(totalAfterDiscount)}`);
        // Vaciar y redirigir en la misma transición: así no se pinta un instante
        // "Tu carrito está vacío" antes de llegar al catálogo (React Router 7
        // aplica navigate() como transición)
        startTransition(() => {
            clearCarrito();
            // replace: al pulsar "Atrás" no se vuelve al checkout de un pedido ya pagado
            navigate("/home", { replace: true });
        });
    };

    if (items.length === 0) {
        return (
            <section className={styles.empty}>
                <h1>Tu carrito está vacío</h1>
                <p>Agrega libros a tu carrito para poder realizar el checkout.</p>
                <Link to="/home">Volver al catálogo</Link>
            </section>
        );
    }

    return (
        <section className={styles.checkout}>
            <Link to="/home" className={styles.back}>← Volver al catálogo</Link>
            <h1>Checkout</h1>
            <form className={styles.layout} onSubmit={handleSubmit}>
                <div>
                    {user?.nombre && <p>Nombre: {user.nombre}</p>}
                    {user?.apellidos && <p>Apellidos: {user.apellidos}</p>}
                    {user?.email && <p>Email: {user.email}</p>}
                    {hasPhysicalBooks && (
                        <Fragment>
                            <div className={styles.card}>
                                <h2>Dirección de entrega</h2>
                                <div className={styles.grid}>
                                    <label className={styles.field}>
                                        Nombre
                                        <input type="text" name="nombre" value={delivery.nombre} onChange={handleDeliveryChange} required />
                                    </label>
                                    <label className={styles.field}>
                                        Apellidos
                                        <input type="text" name="apellidos" value={delivery.apellidos} onChange={handleDeliveryChange} required />
                                    </label>
                                    <label className={styles.field}>
                                        Teléfono
                                        <input type="tel" name="telefono" value={delivery.telefono} onChange={handleDeliveryChange} required />
                                    </label>
                                    <label className={styles.field}>
                                        Calle
                                        <input type="text" name="calle" value={delivery.calle} onChange={handleDeliveryChange} required />
                                    </label>
                                    <label className={styles.field}>
                                        Ciudad
                                        <input type="text" name="ciudad" value={delivery.ciudad} onChange={handleDeliveryChange} required />
                                    </label>
                                    <label className={styles.field}>
                                        Código Postal
                                        <input type="text" name="cp" value={delivery.cp} onChange={handleDeliveryChange} required />
                                    </label>
                                    <label className={styles.field}>
                                        País
                                        <input type="text" name="pais" value={delivery.pais} onChange={handleDeliveryChange} required />
                                    </label>
                                </div>
                            </div>
                            <div className={styles.card}>
                                <h2>Método de envío</h2>
                                {shippingMethods.map(method => {
                                    const isFreeShipping =
                                        method.coste === 0 ||
                                        (method.id === 1 && subtotal >= 35) ||
                                        discountApplied?.codigo === "ENVIOGRATIS";

                                    return (
                                        <label key={method.id} className={styles.shippingOption}>
                                            <input type="radio" name="shippingMethod" value={method.id} checked={shippingMethod === method.id} onChange={() => setShippingMethod(method.id)} />
                                            <div>
                                                <strong>{method.tipo}</strong>
                                                <p>{method.descripcion}</p>
                                            </div>
                                            <span>
                                                {isFreeShipping ? "Gratis" : formatPrice(method.coste)}
                                            </span>
                                        </label>
                                    );
                                })}
                            </div>
                        </Fragment>
                    )}
                    {!hasPhysicalBooks && (
                        <div className={styles.card}>
                            <h2>Entrega digital</h2>
                            <p>Todos los libros de tu pedido son digitales, por lo que no se requiere dirección de entrega ni método de envío.</p>
                            <p>Los libros estarán disponibles en tu cuenta tras completar el pago.</p>
                        </div>
                    )}
                </div>
                <aside>
                    <h2>Resumen del pedido</h2>
                    {items.map(item => (
                        <div key={item.id} className={styles.item}>
                            <p>{item.titulo}</p>
                            <p>{item.autor}</p>
                            <p>{item.anio}</p>
                            <p>{item.genero}</p>
                            <p>{item.formato}</p>
                            <p>{item.quantity} {item.quantity === 1 ? "unidad" : "unidades"}</p>
                            <p>{formatPrice(item.precio * item.quantity)}</p>
                        </div>
                    ))}
                    {discountApplied ? (
                        <div className={styles.discount}>
                            <div>
                                <strong>Código de descuento: {discountApplied.codigo}</strong>
                                <p>{discountApplied.descripcion}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setDiscountApplied(null);
                                    setDiscountCode("");
                                    setDiscountError("");
                                }}
                            >
                                Quitar
                            </button>
                        </div>
                    ) : (
                        <div className={styles.noDiscount}>
                            <input
                                type="text"
                                placeholder="Código de descuento"
                                value={discountCode}
                                onChange={(e) => setDiscountCode(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        e.preventDefault();
                                        handleApplyDiscount();
                                    }
                                }}
                            />
                            <button type="button" onClick={handleApplyDiscount}>Aplicar</button>
                            {discountError && <p className={styles.error}>{discountError}</p>}
                        </div>
                    )}
                    <div className={styles.summary}>
                        <p>Subtotal: {formatPrice(subtotal)}</p>
                        <p>Envío: {shippingCost === 0 ? "GRATIS" : formatPrice(shippingCost)}</p>
                        {discountPrice > 0 && <p>Descuento: -{formatPrice(discountPrice)}</p>}
                        <p className={styles.total}>Total: {formatPrice(totalAfterDiscount)}</p>
                    </div>
                    <button type="submit" className={styles.payButton}>
                        Confirmar y Pagar
                    </button>
                </aside>
            </form>
        </section>
    );
}
