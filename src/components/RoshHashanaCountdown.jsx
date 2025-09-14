import React, { useState, useEffect } from 'react';
import { getDaysUntilRoshHashana, getCurrentHebrewMonth } from '../lib/dates';

const RoshHashanaCountdown = () => {
  const [countdown, setCountdown] = useState(null);
  const [currentHebrewMonth, setCurrentHebrewMonth] = useState(null);

  useEffect(() => {
    const updateCountdown = () => {
      setCountdown(getDaysUntilRoshHashana());
      setCurrentHebrewMonth(getCurrentHebrewMonth());
    };

    // Actualizar inmediatamente
    updateCountdown();

    // Actualizar cada hora
    const interval = setInterval(updateCountdown, 3600000);

    return () => clearInterval(interval);
  }, []);

  if (!countdown) return null;

  const { days, date, year } = countdown;

  const getCountdownMessage = () => {
    if (days === 0) {
      return '¡Hoy es Rosh Hashaná!';
    } else if (days === 1) {
      return 'Rosh Hashaná es mañana';
    } else if (days <= 7) {
      return `Rosh Hashaná en ${days} días`;
    } else if (days <= 30) {
      return `${days} días hasta Rosh Hashaná`;
    } else {
      return `Rosh Hashaná ${year} el ${date.format('D [de] MMMM')}`;
    }
  };

  const getCountdownColor = () => {
    if (days === 0) return 'bg-red-500';
    if (days <= 7) return 'bg-orange-500';
    if (days <= 30) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${getCountdownColor()}`}></div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {getCountdownMessage()}
            </h3>
            {currentHebrewMonth && (
              <p className="text-xs text-slate-600">
                Mes hebreo actual: {currentHebrewMonth}
              </p>
            )}
          </div>
        </div>
        
        {days > 0 && (
          <div className="text-right">
            <div className="text-lg font-bold text-slate-900">
              {days}
            </div>
            <div className="text-xs text-slate-500">
              {days === 1 ? 'día' : 'días'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RoshHashanaCountdown;