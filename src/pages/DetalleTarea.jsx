import { useParams, useNavigate } from "react-router-dom";
import { useTareas } from "../context/useTareas";

function DetalleTarea() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tareas, eliminarTarea } = useTareas();

  const tarea = tareas.find((t) => t.id == id);

  if (!tarea) return <p>No encontrada</p>;

  return (
    <div>
      <h2>{tarea.titulo}</h2>
      <p>{tarea.materia}</p>
      <p>{tarea.fecha}</p>

      <button
        onClick={() => {
          eliminarTarea(tarea.id);
          navigate("/");
        }}
      >
        Eliminar
      </button>
    </div>
  );
}

export default DetalleTarea;
