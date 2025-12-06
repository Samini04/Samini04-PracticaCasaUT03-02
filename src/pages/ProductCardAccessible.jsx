import React from 'react';
import { Link } from 'react-router-dom';

function ProductCardAccessible({ imagen, nombre, precio, link, isFeatured = false }) {

  return (
 
    <Link 
      to={link}
      className="card-link-wrapper"
      aria-label={`${nombre}, precio ${precio}. ${isFeatured ? 'Producto destacado.' : ''} Ver detalles`}
    >
      <article
        className="flex flex-col items-start gap-3 p-4 rounded-lg bg-white shadow-md hover:shadow-lg transition-shadow duration-300"
      >
        
        {/* Imagen del producto */}
        <figure className="w-full aspect-square rounded-lg bg-gray-100 overflow-hidden">
          <img
            src={imagen}
            alt={`Imagen de ${nombre} fresco`} 
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </figure>

        <header className="w-full">
          {/* Título del producto. Usamos <h2> dentro de <article> */}
          <h2
            className={`text-lg font-semibold ${
              isFeatured ? "text-red-600" : "text-gray-800"
            }`}
          >
            <strong>{nombre}</strong>
            {isFeatured && <em className="text-sm"> – Destacado</em>}
          </h2>
        </header>
        
        {/* Precio */}
        <p className="text-xl font-bold text-green-700 mt-[-8px]">
          {precio}
        </p>

      </article>
    </Link>

  );
}

export default ProductCardAccessible;