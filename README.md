# Dashboard de Preferencias del Usuario

Proyecto desarrollado para practicar Hooks de React y Context API.

## Funcionalidades

- Contador interactivo con useState y useRef.
- Modo claro y oscuro con ThemeContext y useEffect.
- Selector de idioma español/inglés con LanguageContext y useMemo.
- Lista de favoritos con useState y useCallback.
- Interfaz tipo Dashboard responsive.

## Tecnologías

- React
- Vite
- JavaScript
- CSS
- Git

## Estructura

```text
src/
├── components/
│   ├── ContadorModulo.jsx
│   ├── FavoritosModulo.jsx
│   ├── LanguageSelectorModulo.jsx
│   └── ThemeSelectorModulo.jsx
│
├── context/
│   ├── LanguageContext.jsx
│   └── ThemeContext.jsx
│
├── App.jsx
├── App.css
└── index.css