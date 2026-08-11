import { useCallback, useState } from 'react';
import { useIdioma } from '../context/LanguageContext';

function FavoritosModulo() {
  const [favoritos, setFavoritos] = useState([]);
  const { diccionario } = useIdioma();

  const productos = [
    { id: 1, nombre: 'Laptop' },
    { id: 2, nombre: 'Celular' },
    { id: 3, nombre: 'Audífonos' },
    { id: 4, nombre: 'Teclado' },
  ];

  const toggleFavorito = useCallback((idProducto) => {
    setFavoritos((prevFavoritos) => {
      const yaEsFavorito = prevFavoritos.includes(idProducto);

      return yaEsFavorito
        ? prevFavoritos.filter((id) => id !== idProducto)
        : [...prevFavoritos, idProducto];
    });
  }, []);

  return (
    <section>
      <h2>{diccionario.favoritos}</h2>

      {productos.map((producto) => {
        const esFavorito = favoritos.includes(producto.id);

        return (
          <div key={producto.id}>
            <span>{producto.nombre}</span>

            <button onClick={() => toggleFavorito(producto.id)}>
              {esFavorito
                ? diccionario.eliminarFavorito
                : diccionario.agregarFavorito}
            </button>
          </div>
        );
      })}

      <p>
        Favoritos seleccionados: {favoritos.length}
      </p>
    </section>
  );
}

export default FavoritosModulo;