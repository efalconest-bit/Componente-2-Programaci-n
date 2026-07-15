function TablaProductos(props) {

  return (
    <div>

      <h3>Lista de Productos</h3>

      <table border="1">

        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Categoría</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>

          {props.productos.length === 0 ? (
            <tr>
              <td colSpan="4">
                No hay productos registrados.
              </td>
            </tr>
          ) : (
            props.productos.map(function (producto) {
              return (
                <tr key={producto.id}>
                  <td>{producto.nombre}</td>
                  <td>${producto.precio.toFixed(2)}</td>
                  <td>{producto.categoria}</td>
                  <td>
                    <button
                      onClick={function () {
                        props.eliminarProducto(producto.id);
                      }}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              );
            })
          )}

        </tbody>

      </table>

    </div>
  );

}

export default TablaProductos;