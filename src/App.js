import './App.css';
import {useState} from 'react';
import Mensaje from './components/Mensaje';

function App() {
  const [nombre, setNombre] = useState('');
  const [edad, setEdad] = useState();
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    let mensajeFinal = '';

    if (edad < 18) {
      mensajeFinal = `Hola ${nombre}, eres muy joven para usar esta aplicación`;
    } else {
      mensajeFinal = `Bienvenido ${nombre}, gracias por usar nuestra aplicación`;
    }
    setMensaje(mensajeFinal);
  }

  return (
    <div className='container'>
      <div className='card'>

        <h1>Bienvenido!</h1>

        <form onSubmit = {handleSubmit}>
          <input
            type = "text"
            placeholder='Ingresa tu nombre'
            value = {nombre}
            onChange = {(e) => setNombre(e.target.value)} 
          />

          <input
            type = "number"
            placeholder='Ingresa tu edad'
            value = {edad}
            onChange = {(e) => setEdad(Number(e.target.value))} 
          />
          <button type='submit'>Enviar</button>
        </form>

        <Mensaje className='mensaje' texto = {mensaje}/>
      </div>
    </div>
  );
}

export default App;
