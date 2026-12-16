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

// Los pedidos solo guardan los datos básicos del libro; la portada la sacamos del catálogo
const getPortada = (bookId) => books.find((b) => b.id === bookId)?.portada;

// Recibe los pedidos del usuario autenticado y muestra solo los 5 más recientes
export default function OrderList({ orders }) {
    const lastOrders = [...orders]
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha) || b.id - a.id)
        .slice(0, MAX_ORDERS);

    if (lastOrders.length === 0) {
        return <p className={styles.empty}>Todavía no has realizado ningún pedido.</p>;
    }

    return (
        <ul className={styles.list}>
            {lastOrders.map((order) => {
                // El descuento del cupón no viene en los datos: es lo que falta para llegar al total
                const descuento = order.subtotal + order.envio - order.total;

                return (
                    <li key={order.id} className={styles.order}>
                        <header className={styles.header}>
                            <div>
                                <p className={styles.id}>Pedido #{String(order.id).padStart(4, "0")}</p>
                                <p className={styles.date}>{formatDate(order.fecha)}</p>
                            </div>
                            <span className={styles.envioTag}>{order.metodoEnvio}</span>
                        </header>

                        <ul className={styles.items}>
                            {order.books.map((book) => {
                                const portada = getPortada(book.id);

                                return (
                                    <li key={book.id} className={styles.item}>
                                        {portada && (
                                            <img
                                                className={styles.cover}
                                                src={portada}
                                                alt=""
                                                width="40"
                                                height="60"
                                                loading="lazy"
                                            />
                                        )}
                                        <div className={styles.info}>
                                            <Link to={`/books/${book.id}`} className={styles.title}>
                                                {book.titulo}
                                            </Link>
                                            <p className={styles.author}>{book.autor}</p>
                                        </div>
                                        <span className={styles.quantity}>
                                            {book.cantidad} × {formatPrice(book.precio)}
                                        </span>
                                    </li>
                                );
                            })}
                        </ul>

                        <dl className={styles.summary}>
                            <dt>Subtotal</dt>
                            <dd>{formatPrice(order.subtotal)}</dd>
                            <dt>Envío</dt>
                            <dd>{order.envio === 0 ? "Gratis" : formatPrice(order.envio)}</dd>
                            {order.cuponDescuento && (
                                <>
                                    <dt>
                                        Cupón <span className={styles.cupon}>{order.cuponDescuento}</span>
                                    </dt>
                                    <dd>{descuento > 0.005 ? `−${formatPrice(descuento)}` : "Aplicado"}</dd>
                                </>
                            )}
                            <dt className={styles.total}>Total</dt>
                            <dd className={styles.total}>{formatPrice(order.total)}</dd>
                        </dl>
                    </li>
                );
            })}
        </ul>
    );
}
