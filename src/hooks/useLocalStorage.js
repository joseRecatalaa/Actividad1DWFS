import { useCallback, useEffect, useRef, useState } from "react";

// Esto es un custom hook que funciona como el useState que hemos visto en clase, pero guarda el valor en el navegador
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const valueRef = useRef(value);

  useEffect(() => {
    valueRef.current = value;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignorar errores de almacenamiento (p. ej. cuota o modo privado)
    }
  }, [key, value]);

  // Escribir de forma síncrona en localStorage evita perder cambios si el componente
  // se desmonta inmediatamente tras actualizar el estado (p. ej. al navegar tras un submit)
  const setStoredValue = useCallback(
    (nextValue) => {
      const resolvedValue =
        typeof nextValue === "function" ? nextValue(valueRef.current) : nextValue;

      valueRef.current = resolvedValue;
      try {
        localStorage.setItem(key, JSON.stringify(resolvedValue));
      } catch {
        // Ignorar errores de almacenamiento (p. ej. cuota o modo privado)
      }
      setValue(resolvedValue);
    },
    [key],
  );

  return [value, setStoredValue];
}
