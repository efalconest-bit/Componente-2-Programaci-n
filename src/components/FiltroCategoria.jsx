function FiltroCategoria(props) {

  function cambiarCategoria(event) {
    props.setCategoriaFiltro(event.target.value);
  }

  return (
    <div>

      <h3>Filtrar por categoría</h3>

      <select
        value={props.categoriaFiltro}
        onChange={cambiarCategoria}
      >
        <option value="Todos">Todos</option>
        <option value="Tecnología">Tecnología</option>
        <option value="Oficina">Oficina</option>
        <option value="Hogar">Hogar</option>
        <option value="Alimentos">Alimentos</option>
        <option value="Otra">Otra</option>
      </select>

    </div>
  );

}

export default FiltroCategoria;