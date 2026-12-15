import { Link } from "react-router-dom";
import { books } from "../../data/books.js";
import { formatPrice } from "../../utils/formatPrice.js";
import styles from "./OrderList.module.css";

const MAX_ORDERS = 5;

const formatDate = (date) =>
  new Date(date).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

// Recibe los pedidos del usuario autenticado y muestra solo los 5 más recientes
export default function OrderList({ orders }) {
  const lastOrders = [...orders]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, MAX_ORDERS);

  if (lastOrders.length === 0) {
    return <p className={styles.empty}>Todavía no has realizado ningún pedido.</p>;
  }

  return (
    <ul className={styles.list}>
      {lastOrders.map((order) => (
        <li key={order.id} className={styles.order}>
          <header className={styles.header}>
            <div>
              <p className={styles.id}>Pedido {order.id}</p>
              <p className={styles.date}>{formatDate(order.date)}</p>
            </div>
            {order.estado && <span className={styles.estado}>{order.estado}</span>}
          </header>

          <ul className={styles.items}>
            {order.items.map(({ bookId, quantity }) => {
              const book = books.find((b) => b.id === bookId);

              return (
                <li key={bookId} className={styles.item}>
                  {book ? (
                    <>
                      <img
                        className={styles.cover}
                        src={book.portada}
                        alt=""
                        width="40"
                        height="60"
                        loading="lazy"
                      />
                      <Link to={`/books/${book.id}`} className={styles.title}>
                        {book.titulo}
                      </Link>
                    </>
                  ) : (
                    <span className={styles.title}>Libro no disponible</span>
                  )}
                  <span className={styles.quantity}>× {quantity}</span>
                </li>
              );
            })}
          </ul>

          <p className={styles.total}>
            Total <strong>{formatPrice(order.total)}</strong>
          </p>
        </li>
      ))}
    </ul>
  );
}
