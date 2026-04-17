import { useEffect, useState } from "react";
import { TareasContext } from "./TareasContext";

export function TareasProvider({ children }) {
  const [tareas, setTareas] = useState(() => {
    const data = localStorage.getItem("tareas");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  }, [tareas]);

  const agregarTarea = (tarea) => {
    const nueva = {
      ...tarea,
      id: Date.now(),
      completada: false,
    };
    setTareas((prev) => [...prev, nueva]);
  };

  const toggleTarea = (id) => {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t)),
    );
  };

  const eliminarTarea = (id) => {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <TareasContext.Provider
      value={{ tareas, agregarTarea, toggleTarea, eliminarTarea }}
    >
      {children}
    </TareasContext.Provider>
  );
}
