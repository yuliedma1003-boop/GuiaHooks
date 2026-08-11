import { createContext, useContext, useMemo, useState } from 'react';

const LanguageContext = createContext();

const textosES = {
  titulo: 'Dashboard de Preferencias del Usuario',
  contador: 'Contador Interactivo',
  modoOscuro: 'Modo Oscuro',
  idioma: 'Selector de Idioma',
  favoritos: 'Lista de Favoritos',
  incrementar: 'Incrementar',
  decrementar: 'Decrementar',
  reiniciar: 'Reiniciar',
  cambiarTema: 'Cambiar Tema',
  mostrarInteracciones: 'Mostrar interacciones',
  temaActual: 'Tema actual',
  idiomaActual: 'Idioma actual',
  agregarFavorito: 'Agregar a Favoritos',
  eliminarFavorito: 'Eliminar de Favoritos',
};

const textosEN = {
  titulo: 'User Preferences Dashboard',
  contador: 'Interactive Counter',
  modoOscuro: 'Dark Mode',
  idioma: 'Language Selector',
  favoritos: 'Favorites List',
  incrementar: 'Increment',
  decrementar: 'Decrement',
  reiniciar: 'Reset',
  cambiarTema: 'Change Theme',
  mostrarInteracciones: 'Show interactions',
  temaActual: 'Current theme',
  idiomaActual: 'Current language',
  agregarFavorito: 'Add to Favorites',
  eliminarFavorito: 'Remove from Favorites',
};

export function LanguageProvider({ children }) {
  const [idioma, setIdioma] = useState('es');

  const diccionario = useMemo(() => {
    console.log('Procesando traducciones...');

    return idioma === 'es' ? textosES : textosEN;
  }, [idioma]);

  const cambiarIdioma = () => {
    setIdioma((idiomaActual) =>
      idiomaActual === 'es' ? 'en' : 'es'
    );
  };

  return (
    <LanguageContext.Provider
      value={{ idioma, cambiarIdioma, diccionario }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useIdioma() {
  return useContext(LanguageContext);
}