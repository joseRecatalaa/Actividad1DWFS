import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

export default function NotFound() {
  return (
    <section className={styles.notFound}>
      <p className={styles.code}>404</p>
      <h1 className={styles.heading}>Página no encontrada</h1>
      <p className={styles.text}>
        Parece que esta página se ha perdido entre las estanterías.
      </p>
      <div className={styles.actions}>
        <Link to="/home" className={styles.primary}>
          Ver catálogo
        </Link>
        <Link to="/" className={styles.secondary}>
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}
