import { useState } from "react";

function FormularioProducto(props) {
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");
  const [categoria, setCategoria] = useState("");

  function guardarProducto(event) {
    event.preventDefault();

    // Validar nombre
    if (nombre.trim() === "") {
      alert("Ingrese el nombre del producto.");
      return;
    }

    // Validar precio vacío
    if (precio === "") {
      alert("Ingrese el precio.");
      return;
    }

    // Validar que sea numérico
    if (isNaN(precio)) {
      alert("El precio debe ser un número.");
      return;
    }

    // Validar que sea mayor que cero
    if (Number(precio) <= 0) {
      alert("El precio debe ser mayor que cero.");
      return;
    }

    // Validar categoría
    if (categoria === "") {
      alert("Seleccione una categoría.");
      return;
    }

    // Crear el objeto producto
    const producto = {
      id: Date.now(),
      nombre: nombre,
      precio: Number(precio),
      categoria: categoria
    };

    // Enviar el producto a App.jsx
    props.agregarProducto(producto);

    // Limpiar formulario
    setNombre("");
    setPrecio("");
    setCategoria("");
  }

  return (
    <form onSubmit={guardarProducto}>

      <div>
        <label>Nombre del producto</label><br />
        <input
          type="text"
          value={nombre}
          onChange={function (event) {
            setNombre(event.target.value);
          }}
        />
      </div>

      <br />

      <div>
        <label>Precio</label><br />
        <input
          type="text"
          value={precio}
          onChange={function (event) {
            setPrecio(event.target.value);
          }}
        />
      </div>

      <br />

      <div>
        <label>Categoría</label><br />
        <select
          value={categoria}
          onChange={function (event) {
            setCategoria(event.target.value);
          }}
        >
          <option value="">Seleccione una categoría</option>
          <option value="Tecnología">Tecnología</option>
          <option value="Oficina">Oficina</option>
          <option value="Hogar">Hogar</option>
          <option value="Alimentos">Alimentos</option>
          <option value="Otra">Otra</option>
        </select>
      </div>

      <br />

      <button type="submit">
        Guardar
      </button>

    </form>
  );
}

export default FormularioProducto;