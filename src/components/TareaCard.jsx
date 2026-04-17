import { useTareas } from "../context/useTareas";
import { Link } from "react-router-dom";

function TareaCard({ id, titulo, materia, fecha, completada }) {
  const { toggleTarea } = useTareas();

  return (
    <div
      style={{
        opacity: completada ? 0.5 : 1,
        textDecoration: completada ? "line-through" : "none",
        border: "1px solid #ccc",
        margin: "10px",
        padding: "10px",
      }}
    >
      <h3>{titulo}</h3>
      <p>{materia}</p>
      <p>{fecha}</p>

      <button onClick={() => toggleTarea(id)}>
        {completada ? "Desmarcar" : "Completar"}
      </button>

      <br />
      <Link to={`/tarea/${id}`}>Ver detalle</Link>
    </div>
  );
}

export default TareaCard;
