function Header({ pendientes }) {
  return (
    <header>
      <h1>TaskUPC — Mi Gestor Académico</h1>
      <p>Tareas pendientes: {pendientes}</p>
    </header>
  );
}

export default Header;
