import { useState } from 'react'
import Boton from "./components/Boton"
import InputText from './components/InputText'
import './App.css'

function App() {

  const [numer1, setNumero1] = useState(0);
  const [numer2, setNumero2] = useState(0);
  const [resultado, setResultado] = useState(0);
  const sumar =()=>{
    let suma = numer1 + numer2
    setResultado(suma)
  }
  const restar=()=>{
    let resta = numer1 - numer2
    setResultado(resta)
  }
  
  const multiplicar=()=>{
    let multiplicar = numer1 * numer2
    setResultado(multiplicar)
  }
  const dividir =()=>{
    let dividir = numer1 / numer2
    setResultado (dividir)
  }

  const [tarea, setTarea] = useState("")
  const [listadoTareas, setListadoTareas] = useState([])

  const agregarTarea =()=>{
    //Los 3 puntos es expredOperator sirve para hacer una copia del listado y lo va a guardar para que mantenaga la informacion
    setListadoTareas([...listadoTareas, tarea]);
    setTarea("");
  }

  const eliminarTarea =(index)=>{
    const eliminarTarea = listadoTareas.filter((_, i)=> i !==index);
    setListadoTareas(eliminarTarea)
  }

  return (
    <>
    <h1>Suma de dos numeros usando useState</h1>
    <InputText texto= "Numero 1" type= "number"
    value={numer1}
    onChange={(event) => setNumero1 (Number(event.target.value))}/>
    <InputText texto= "Numero 2" type= "number"
    value={numer2}
    onChange={(event) => setNumero2 (Number(event.target.value))}/>
    <Boton texto="Sumar" onClick={sumar}/>
    <Boton texto="Restar" onClick={restar}/>

    <Boton texto="Dividir" onClick={dividir}/>

    <Boton texto="Multiplicar" onClick={multiplicar}/>
    <p>Resultado: {resultado}</p>

    <h1>TODO: Listado de tareas</h1>
    <InputText
    texto="Tarea"
    type="text"
    value={tarea}
    onChange={(e)=> setTarea(e.target.value)}
    />
    <Boton texto="Agregar Tarea" onClick={agregarTarea}/>
    <ul>
      {listadoTareas.map((tarea, index)=>(
        <>
        <li key={index}>{tarea}</li>
        <Boton texto="Eliminar Tarea" onClick={() => eliminarTarea(index)}/>
        
        </>
      ))}
    </ul>

    </>


  )
}

export default App
