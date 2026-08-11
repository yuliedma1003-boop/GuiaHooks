import { useTema } from '../context/ThemeContext';
import { useIdioma } from '../context/LanguageContext';

function ThemeSelectorModulo() {
  const { tema, alternarTema } = useTema();
  const { diccionario } = useIdioma();

  return (
    <section>
      <h2>{diccionario.modoOscuro}</h2>

      <p>
        {diccionario.temaActual}: {tema}
      </p>

      <button onClick={alternarTema}>
        {diccionario.cambiarTema}
      </button>
    </section>
  );
}

export default ThemeSelectorModulo;