import { useState } from "react";
import Boton from "./components/Boton";
import InputText from "./components/InputText";
import "./App.css";

function App() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [carnet, setCarnet] = useState("");
  const [listadoTareas, setListadoTareas] = useState([]);

  const agregarTarea = () => {
    let objetoEstudiante = { nombre, edad, carnet };
    setListadoTareas([...listadoTareas, objetoEstudiante]);
    setNombre("");
    setEdad("");
    setCarnet("");
  };

  return (
    <div className="contenedor">
      <h1>Registro de Estudiantes</h1>

      <div className="formulario-horizontal">
        <div className="campo">
          <label>Nombre</label>
          <InputText
            type="text"
            value={nombre}
            onChange={(event) => setNombre(event.target.value)}
            placeHolder=""
          />
        </div>

        <div className="campo">
          <label>Edad</label>
          <InputText
            type="number"
            value={edad}
            onChange={(event) => setEdad(event.target.value)}
            placeHolder=""
          />
        </div>

        <div className="campo">
          <label>Carnet</label>
          <InputText
            type="text"
            value={carnet}
            onChange={(event) => setCarnet(event.target.value)}
            placeHolder=""
          />
        </div>

        <div className="campo-boton">
          <Boton texto="Agregar" onClick={agregarTarea} />
        </div>
      </div>

      <h2>Listado:</h2>

      <div className="tabla-estilo">
        {listadoTareas.map((t, index) => (
          <div key={index} className="fila-estudiante">
            <span><strong>Nombre:</strong> {t.nombre}</span>
            <span><strong>Edad:</strong> {t.edad}</span>
            <span><strong>Carnet:</strong> {t.carnet}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;