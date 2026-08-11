import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState('light');

  useEffect(() => {
    document.body.className = tema;

    console.log(`Tema aplicado: ${tema}`);

    return () => {
      console.log('Limpiando clases anteriores...');
    };
  }, [tema]);

  const alternarTema = () => {
    setTema((temaActual) =>
      temaActual === 'light' ? 'dark' : 'light'
    );
  };

  return (
    <ThemeContext.Provider value={{ tema, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTema() {
  return useContext(ThemeContext);
}