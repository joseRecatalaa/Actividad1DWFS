import { useAuth } from "../../context/AuthContext.jsx";
import { useOrders } from "../../hooks/useOrders.js";
import OrderList from "../../components/OrderList/OrderList.jsx";
import styles from "./Profile.module.css";

const formatDate = (date) => new Date(date).toLocaleDateString("es-ES");

export default function Profile() {
  const { user, logout } = useAuth();
  const { getOrdersByUser } = useOrders();

  // Pedidos del usuario autenticado; OrderList se queda con los 5 más recientes
  const userOrders = getOrdersByUser(user.id);

  const { calle, cp, ciudad, pais } = user.direccion;

  return (
    <section className={styles.profile}>
      <h1 className={styles.heading}>Mi perfil</h1>

      <article className={styles.card}>
        <h2 className={styles.name}>
          {user.nombre} {user.apellidos}
        </h2>

        <dl className={styles.data}>
          <dt>Email</dt>
          <dd>{user.email}</dd>
          <dt>Teléfono</dt>
          <dd>{user.telefono}</dd>
          <dt>Dirección</dt>
          <dd>
            {calle}, {cp} {ciudad} ({pais})
          </dd>
          <dt>Cliente desde</dt>
          <dd>{formatDate(user.fechaAlta)}</dd>
        </dl>

        <button type="button" className={styles.logout} onClick={logout}>
          Cerrar sesión
        </button>
      </article>

      <h2 className={styles.subheading}>Últimos pedidos</h2>
      <OrderList orders={userOrders} />
    </section>
  );
}
