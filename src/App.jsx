import './App.css';
import ContadorModulo from './components/ContadorModulo';
import ThemeSelectorModulo from './components/ThemeSelectorModulo';
import LanguageSelectorModulo from './components/LanguageSelectorModulo';
import FavoritosModulo from './components/FavoritosModulo';

import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider, useIdioma } from './context/LanguageContext';

function Dashboard() {
  const { diccionario } = useIdioma();

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <h1>{diccionario.titulo}</h1>
        <p>Administra tus preferencias</p>
      </header>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <ContadorModulo />
        </div>

        <div className="dashboard-card">
          <ThemeSelectorModulo />
        </div>

        <div className="dashboard-card">
          <LanguageSelectorModulo />
        </div>

        <div className="dashboard-card favoritos-card">
          <FavoritosModulo />
        </div>
      </div>
    </main>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Dashboard />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;