import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTareas } from "../context/useTareas";

function NuevaTarea() {
  const [form, setForm] = useState({
    titulo: "",
    materia: "",
    fecha: "",
  });

  const { agregarTarea } = useTareas();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    agregarTarea(form);
    navigate("/");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="titulo"
        placeholder="Título"
        onChange={handleChange}
        required
      />
      <input
        name="materia"
        placeholder="Materia"
        onChange={handleChange}
        required
      />
      <input name="fecha" type="date" onChange={handleChange} required />
      <button type="submit">Guardar</button>
    </form>
  );
}

export default NuevaTarea;
