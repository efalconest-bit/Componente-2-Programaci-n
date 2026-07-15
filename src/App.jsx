import { useState } from "react";
import "./App.css";

import FormularioProducto from "./components/FormularioProducto";
import FiltroCategoria from "./components/FiltroCategoria";
import TablaProductos from "./components/TablaProductos";

function App() {
  const [productos, setProductos] = useState([]);
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todos");

  // Agregar un nuevo producto
  function agregarProducto(producto) {
    setProductos([...productos, producto]);
  }

  // Eliminar un producto
  function eliminarProducto(id) {
    let confirmar = window.confirm("¿Desea eliminar este producto?");

    if (confirmar) {
      const nuevaLista = productos.filter(function (producto) {
        return producto.id !== id;
      });

      setProductos(nuevaLista);
    }
  }

  // Filtrar productos
  let productosFiltrados;

  if (categoriaFiltro === "Todos") {
    productosFiltrados = productos;
  } else {
    productosFiltrados = productos.filter(function (producto) {
      return producto.categoria === categoriaFiltro;
    });
  }

  // Calcular el costo total
  let costoTotal = 0;

  for (let i = 0; i < productos.length; i++) {
    costoTotal = costoTotal + Number(productos[i].precio);
  }

  return (
    <div className="contenedor">
      <h1>Sistema de Inventario</h1>

      <FormularioProducto agregarProducto={agregarProducto} />

      <FiltroCategoria
        categoriaFiltro={categoriaFiltro}
        setCategoriaFiltro={setCategoriaFiltro}
      />

      <TablaProductos
        productos={productosFiltrados}
        eliminarProducto={eliminarProducto}
      />

      <h2>Costo total del inventario: ${costoTotal.toFixed(2)}</h2>
    </div>
  );
}

export default App;