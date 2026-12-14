import { useCarrito } from "../../context/CarritoContext.jsx";
import { formatPrice } from "../../utils/formatPrice.js";
import styles from "./CarritoItem.module.css";

export default function CarritoItem({ item }) {
  const { removeFromCarrito } = useCarrito();

  return (
    <li className={styles.item}>
      <img
        className={styles.cover}
        src={item.portada}
        alt=""
        width="60"
        height="90"
      />
      <div>
        <p className={styles.title}>{item.titulo}</p>
        <p className={styles.price}>
          {item.quantity} × {formatPrice(item.precio)}
        </p>
        <button
          type="button"
          className={styles.remove}
          aria-label={`Eliminar ${item.titulo}`}
          onClick={() => removeFromCarrito(item.id)}
        >
          Eliminar
        </button>
      </div>
    </li>
  );
}
