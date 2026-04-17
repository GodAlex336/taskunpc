import { useContext } from "react";
import { TareasContext } from "./TareasContext";

export function useTareas() {
  const ctx = useContext(TareasContext);
  if (!ctx) {
    throw new Error("useTareas debe usarse dentro de TareasProvider");
  }
  return ctx;
}
