import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext.jsx";
import { formatPrice } from "../../utils/formatPrice.js";
import CarritoItem from "../CarritoItem/CarritoItem.jsx";
import styles from "./Carrito.module.css";

export default function Carrito() {
    const { items, totalPrice, isCarritoOpen, closeCarrito } = useCarrito();
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isCarritoOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isCarritoOpen && dialog.open) {
            dialog.close();
        }
    }, [isCarritoOpen]);

    // Fallback para navegadores sin soporte de closedby="any"
    const handleBackdropClick = (event) => {
        if ("closedBy" in HTMLDialogElement.prototype) return;
        const dialog = dialogRef.current;
        if (!dialog || event.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();
        const isInsideDialog =
            rect.top <= event.clientY &&
            event.clientY <= rect.top + rect.height &&
            rect.left <= event.clientX &&
            event.clientX <= rect.left + rect.width;

        if (!isInsideDialog) {
            dialog.close();
        }
    };

    return (
        <dialog
            ref={dialogRef}
            closedby="any"
            className={styles.carrito}
            aria-labelledby="carrito-title"
            onClick={handleBackdropClick}
            onClose={closeCarrito}
        >
            <div className={styles.header}>
                <h2 id="carrito-title">Carrito</h2>
                <button type="button" className={styles.close} onClick={closeCarrito}>
                    Cerrar
                </button>
            </div>

            {items.length === 0 ? (
                <p>Tu carrito está vacío.</p>
            ) : (
                <>
                    <ul className={styles.list}>
                        {items.map((item) => (
                            <CarritoItem key={item.id} item={item} />
                        ))}
                    </ul>
                    <p className={styles.total}>
                        Total: <strong>{formatPrice(totalPrice)}</strong>
                    </p>
                    <Link to="/checkout" className={styles.checkout} onClick={closeCarrito}>
                        Tramitar pedido
                    </Link>
                </>
            )}
        </dialog>
    );
}
