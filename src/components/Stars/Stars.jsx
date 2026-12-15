import styles from "./Stars.module.css";

const ESTRELLAS = "★★★★★";

// Muestra estrellas rellenas en proporción a la valoración (admite decimales:
// 4.3 pinta cuatro estrellas completas y un 30 % de la quinta).
export default function Stars({ value, max = 5 }) {
    const valor = Math.min(Math.max(Number(value) || 0, 0), max);
    const porcentaje = (valor / max) * 100;

    return (
        <span
            className={styles.stars}
            role="img"
            aria-label={`Valoración: ${valor.toFixed(1)} de ${max}`}
        >
      {/* Capa de fondo: 5 estrellas vacías, que fijan el ancho del conjunto */}
            <span aria-hidden="true">{ESTRELLAS}</span>
            {/* Capa superior: las mismas estrellas, recortadas al porcentaje */}
            <span
                className={styles.fill}
                style={{ width: `${porcentaje}%` }}
                aria-hidden="true"
            >
        {ESTRELLAS}
      </span>
    </span>
    );
}