import Header from "./Components/Header";
import ListaTareas from "./Components/ListaTareas";
import { tareasIniciales } from "./Data/tareas";

function App() {
  const pendientes = tareasIniciales.filter(
    (tarea) => !tarea.completada,
  ).length;

  return (
    <div>
      <Header pendientes={pendientes} />
      <ListaTareas />
    </div>
  );
}

export default App;
