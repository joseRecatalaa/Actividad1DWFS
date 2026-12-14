import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext.jsx";
import { formatPrice } from "../../utils/formatPrice.js";
import CarritoItem from "../CarritoItem/CarritoItem.jsx";
import styles from "./Carrito.module.css";

export default function Carrito() {
  const { items, totalPrice, closeCarrito } = useCarrito();
  const dialogRef = useRef(null);

  useEffect(() => {
    dialogRef.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.carrito}
      aria-labelledby="carrito-title"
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
