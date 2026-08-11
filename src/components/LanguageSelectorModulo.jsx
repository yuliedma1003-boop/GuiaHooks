import { useIdioma } from '../context/LanguageContext';

function LanguageSelectorModulo() {
  const { idioma, cambiarIdioma } = useIdioma();

  return (
    <section>
      <h2>Selector de Idioma</h2>

      <p>Idioma actual: {idioma === 'es' ? 'Español' : 'English'}</p>

      <button onClick={cambiarIdioma}>
        Cambiar Idioma
      </button>
    </section>
  );
}

export default LanguageSelectorModulo;