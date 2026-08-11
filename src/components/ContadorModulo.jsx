import { useState, useRef } from 'react';
import { useIdioma } from '../context/LanguageContext';

function ContadorModulo() {
  const [valor, setValor] = useState(0);
  const totalClicsRef = useRef(0);

  const { diccionario } = useIdioma();

  const manejarAccion = (delta) => {
    totalClicsRef.current += 1;
    setValor((valorActual) => valorActual + delta);
  };

  const reiniciar = () => {
    setValor(0);
  };

  const mostrarInteracciones = () => {
    console.log(`Interacciones totales: ${totalClicsRef.current}`);
  };

  return (
    <section>
      <h2>{diccionario.contador}</h2>

      <p>Valor actual: {valor}</p>

      <button onClick={() => manejarAccion(1)}>
        {diccionario.incrementar}
      </button>

      <button onClick={() => manejarAccion(-1)}>
        {diccionario.decrementar}
      </button>

      <button onClick={reiniciar}>
        {diccionario.reiniciar}
      </button>

      <button onClick={mostrarInteracciones}>
        {diccionario.mostrarInteracciones}
      </button>
    </section>
  );
}

export default ContadorModulo;