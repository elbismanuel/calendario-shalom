import festividades from '../data/festividades.json';
import { gregorianToHebrew } from './dates';
import dayjs from 'dayjs';
import { HDate } from '@hebcal/core';

// Configurar zona horaria
const TIMEZONE = 'America/Panama';

// Cargar festividades
export const loadFestividades = () => {
  return festividades.festividades;
};

// Obtener festividades para una fecha específica
export const getFestividadForDate = (dateISO) => {
  const hebrew = gregorianToHebrew(dateISO);
  if (!hebrew) return null;

  const festividad = festividades.festividades.find(fest => {
    // Normalizar nombres de meses para comparación
    const festMes = fest.fechaHebrea.mes;
    const currentMes = hebrew.nombreMes;
    
    // Mapeo de variaciones de nombres de meses
    const monthMapping = {
      'Tishrei': ['Tishrei'],
      'Jeshván': ['Cheshvan', 'Jeshván', 'Heshvan'],
      'Kislev': ['Kislev'],
      'Tevet': ['Tevet'],
      'Shvat': ['Sh\'vat', 'Shvat', 'Shevat'],
      'Adar': ['Adar'],
      'Adar I': ['Adar I'],
      'Adar II': ['Adar II'],
      'Nisán': ['Nisan', 'Nisán'],
      'Iyar': ['Iyyar', 'Iyar'],
      'Siván': ['Sivan', 'Siván'],
      'Tamuz': ['Tamuz'],
      'Av': ['Av'],
      'Elul': ['Elul']
    };

    // Encontrar coincidencia de mes
    let monthMatch = false;
    for (const [key, variations] of Object.entries(monthMapping)) {
      if (variations.includes(festMes) && variations.includes(currentMes)) {
        monthMatch = true;
        break;
      }
    }

    return monthMatch && fest.fechaHebrea.dia === hebrew.d;
  });

  return festividad || null;
};

// Función mejorada para obtener próximas festividades usando HDate
export const getNextFestividades = (limit = 5) => {
  const today = dayjs().tz(TIMEZONE);
  const currentHebrew = gregorianToHebrew(today.format('YYYY-MM-DD'));
  
  if (!currentHebrew) return [];

  const upcomingFests = [];
  const currentYear = currentHebrew.y;
  const nextYear = currentYear + 1;

  // Procesar festividades para este año y el próximo
  for (const year of [currentYear, nextYear]) {
    for (const fest of festividades.festividades) {
      try {
        // Usar HDate para conversión más precisa
        const hDate = new HDate(fest.fechaHebrea.dia, fest.fechaHebrea.mes, year);
        const gregDate = hDate.greg();
        const festDate = dayjs(gregDate).tz(TIMEZONE);
        
        // Solo incluir fechas futuras
        if (festDate.isAfter(today, 'day')) {
          const daysUntil = festDate.diff(today, 'day');
          
          upcomingFests.push({
            ...fest,
            fechaGregoriana: festDate.format('YYYY-MM-DD'),
            fechaGregorianaObj: festDate,
            diasRestantes: daysUntil,
            añoHebreo: year
          });
        }
      } catch (error) {
        // Si falla HDate, usar método alternativo
        try {
          // Mapeo aproximado de meses hebreos
          const monthToGregorian = {
            'Tishrei': 9,      // Sept-Oct
            'Cheshvan': 10,    // Oct-Nov
            'Jeshván': 10,     // Oct-Nov  
            'Kislev': 11,      // Nov-Dec
            'Tevet': 12,       // Dec-Jan
            'Shvat': 1,        // Jan-Feb
            'Sh\'vat': 1,      // Jan-Feb
            'Adar': 2,         // Feb-Mar
            'Adar I': 2,       // Feb-Mar
            'Adar II': 3,      // Mar-Apr
            'Nisán': 3,        // Mar-Apr
            'Nisan': 3,        // Mar-Apr
            'Iyar': 4,         // Apr-May
            'Iyyar': 4,        // Apr-May
            'Siván': 5,        // May-Jun
            'Sivan': 5,        // May-Jun
            'Tamuz': 6,        // Jun-Jul
            'Av': 7,           // Jul-Aug
            'Elul': 8          // Aug-Sep
          };

          const approxMonth = monthToGregorian[fest.fechaHebrea.mes] || 1;
          let targetYear = year + 3761; // Conversión aproximada

          // Ajustar año para meses que cruzan el calendario gregoriano
          if (approxMonth <= 6) {
            targetYear = year + 3761 + 1;
          }

          const approxDay = Math.min(fest.fechaHebrea.dia, 28);
          const estimatedDate = dayjs(`${targetYear}-${approxMonth.toString().padStart(2, '0')}-${approxDay.toString().padStart(2, '0')}`).tz(TIMEZONE);
          
          if (estimatedDate.isAfter(today, 'day')) {
            const daysUntil = estimatedDate.diff(today, 'day');
            
            upcomingFests.push({
              ...fest,
              fechaGregoriana: estimatedDate.format('YYYY-MM-DD'),
              fechaGregorianaObj: estimatedDate,
              diasRestantes: daysUntil,
              añoHebreo: year
            });
          }
        } catch (secondaryError) {
          console.warn('Error calculating date for', fest.nombre, secondaryError);
        }
      }
    }
  }

  // Ordenar por fecha más cercana y limitar resultados
  return upcomingFests
    .sort((a, b) => a.diasRestantes - b.diasRestantes)
    .slice(0, limit);
};

// Obtener la próxima festividad (la más cercana)
export const getNextFestividad = () => {
  const proximasFestividades = getNextFestividades(1);
  return proximasFestividades.length > 0 ? proximasFestividades[0] : null;
};

// Obtener días hasta la próxima festividad
export const getDaysUntilNextFestividad = () => {
  const nextFest = getNextFestividad();
  if (!nextFest) return null;

  return {
    days: nextFest.diasRestantes,
    festividad: nextFest,
    date: nextFest.fechaGregorianaObj,
    hebrewYear: nextFest.añoHebreo
  };
};

// Obtener color de festividad
export const getFestividadColor = (festividad) => {
  return festividad?.color || '#64748B';
};

// Obtener emoji
export const getFestividadEmoji = (festividad) => {
  if (!festividad) return '';
  return festividad.emoji;
};