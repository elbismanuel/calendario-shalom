import React, { useState, useEffect } from 'react';
import { getDaysUntilNextFestividad } from '../lib/festividades';
import { getCurrentHebrewMonth } from '../lib/dates';

const NextFestivalCountdown = () => {
  const [countdown, setCountdown] = useState(null);
  const [currentHebrewMonth, setCurrentHebrewMonth] = useState(null);

  useEffect(() => {
    const updateCountdown = () => {
      setCountdown(getDaysUntilNextFestividad());
      setCurrentHebrewMonth(getCurrentHebrewMonth());
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 3600000);
    return () => clearInterval(interval);
  }, []);

  if (!countdown || !countdown.festividad) return null;

  const { days, festividad } = countdown;

  const getCountdownMessage = () => {
    if (days === 0) {
      return `¡Hoy es ${festividad.nombre}!`;
    } else if (days === 1) {
      return `${festividad.nombre} mañana`;
    } else if (days <= 7) {
      return `${festividad.nombre} en ${days} días`;
    } else if (days <= 30) {
      return `${days} días hasta ${festividad.nombre}`;
    } else {
      return `${festividad.nombre} el ${countdown.date ? countdown.date.format('D [de] MMMM') : ''}`;
    }
  };

  const getCountdownColor = () => {
    if (days === 0) return 'bg-red-500';
    if (days <= 3) return 'bg-orange-500';
    if (days <= 7) return 'bg-yellow-500';
    if (days <= 30) return 'bg-blue-500';
    return 'bg-slate-500';
  };

  return (
    <>
      {/* VERSIÓN MÓVIL - Compacta */}
      <div className="md:hidden bg-white rounded-lg shadow-md p-3 mb-4 border-l-4" style={{ borderLeftColor: festividad.color }}>
        <div className="flex items-center space-x-3">
          <div className="flex items-center">
            <span className="text-xl">{festividad.emoji}</span>
            <div className={`w-2 h-2 rounded-full ml-1 ${getCountdownColor()}`}></div>
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-bold text-slate-900 leading-tight">
              {getCountdownMessage()}
            </h3>
            <div className="text-xs text-slate-600 font-hebrew" dir="rtl">
              {festividad.nombreHebreo}
            </div>
          </div>
          
          {days > 0 && (
            <div className="text-right">
              <div className="text-lg font-bold text-slate-900">{days}</div>
              <div className="text-xs text-slate-500">días</div>
            </div>
          )}
        </div>
      </div>

      {/* VERSIÓN DESKTOP - Completa */}
      <div className="hidden md:block bg-white rounded-lg shadow-md p-4 mb-4 border-l-4" style={{ borderLeftColor: festividad.color }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center justify-center">
              <span className="text-2xl">{festividad.emoji}</span>
              <div className={`w-3 h-3 rounded-full ml-2 ${getCountdownColor()}`}></div>
            </div>
            
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                {getCountdownMessage()}
              </h3>
              <div className="flex items-center space-x-2 text-sm text-slate-600">
                {currentHebrewMonth && (
                  <span>Mes actual: {currentHebrewMonth}</span>
                )}
                {festividad.nombreHebreo && (
                  <>
                    <span>•</span>
                    <span className="font-hebrew" dir="rtl">{festividad.nombreHebreo}</span>
                  </>
                )}
              </div>
            </div>
          </div>
          
          {days > 0 && (
            <div className="text-right">
              <div className="text-2xl font-bold text-slate-900">{days}</div>
              <div className="text-sm text-slate-500">{days === 1 ? 'día' : 'días'}</div>
            </div>
          )}
        </div>
        
        {festividad.descripcion && (
          <div className="mt-3 pt-3 border-t border-slate-100">
            <p className="text-sm text-slate-500">
              {festividad.descripcion}
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default NextFestivalCountdown;