import React from 'react';
import { getFestividadEmoji, getFestividadColor } from '../lib/festividades';

const FestividadIndicator = ({ festividad, size = 'normal' }) => {
  if (!festividad) return null;

  const sizeClasses = {
    small: 'text-xl',      // Más grande que antes
    normal: 'text-2xl',    // Más grande que antes
    large: 'text-4xl'      // Más grande que antes
  };

  const containerClasses = {
    small: 'w-8 h-8',      // Contenedor más grande
    normal: 'w-10 h-10',   // Contenedor más grande
    large: 'w-16 h-16'     // Contenedor más grande
  };

  return (
    <div 
      className={`${containerClasses[size]} flex items-center justify-center rounded-full border-2 festival-container`}
      style={{ 
        borderColor: getFestividadColor(festividad),
        backgroundColor: `${getFestividadColor(festividad)}20`
      }}
      title={`${festividad.nombre} - ${festividad.descripcion}`}
    >
      <span className={`${sizeClasses[size]} festival-emoji`}>
        {getFestividadEmoji(festividad)}
      </span>
    </div>
  );
};

export default FestividadIndicator;