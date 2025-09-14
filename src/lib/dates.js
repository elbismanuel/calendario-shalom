import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';
import isoWeek from 'dayjs/plugin/isoWeek';
import 'dayjs/locale/es';
import { HDate, months } from '@hebcal/core';

dayjs.extend(timezone);
dayjs.extend(utc);
dayjs.extend(isoWeek);

// Configurar zona horaria por defecto
const TIMEZONE = 'America/Panama';

export const dayJsConfig = () => {
  dayjs.tz.setDefault(TIMEZONE);
  dayjs.locale('es');
};

// Nombres de meses hebreos en español
const HEBREW_MONTHS_ES = {
  'Tishrei': 'Tishrei',
  'Cheshvan': 'Jeshván',
  'Kislev': 'Kislev',
  'Tevet': 'Tevet',
  'Sh\'vat': 'Shvat',
  'Adar': 'Adar',
  'Adar I': 'Adar I',
  'Adar II': 'Adar II',
  'Nisan': 'Nisán',
  'Iyyar': 'Iyar',
  'Sivan': 'Siván',
  'Tamuz': 'Tamuz',
  'Av': 'Av',
  'Elul': 'Elul'
};

// Nombres de días de la semana en español y hebreo (PRIORIDAD HEBREA)
export const DAYS_OF_WEEK_COMBINED = [
  { he: 'יוֹם רִאשׁוֹן', es: 'Domingo', short: 'Dom', heShort: 'א׳' },
  { he: 'יוֹם שֵׁנִי', es: 'Lunes', short: 'Lun', heShort: 'ב׳' },
  { he: 'יוֹם שְׁלִישִׁי', es: 'Martes', short: 'Mar', heShort: 'ג׳' },
  { he: 'יוֹם רְבִיעִי', es: 'Miércoles', short: 'Mié', heShort: 'ד׳' },
  { he: 'יוֹם חֲמִישִׁי', es: 'Jueves', short: 'Jue', heShort: 'ה׳' },
  { he: 'יוֹם שִׁישִׁי', es: 'Viernes', short: 'Vie', heShort: 'ו׳' },
  { he: 'שַׁבָּת', es: 'Sábado', short: 'Sáb', heShort: 'ש׳' }
];

export const MONTHS_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

// Conversión de gregoriano a hebreo
export const gregorianToHebrew = (dateISO) => {
  try {
    const date = dayjs(dateISO).tz(TIMEZONE);
    const hDate = new HDate(date.toDate());
    
    const monthName = hDate.getMonthName();
    const nombreMes = HEBREW_MONTHS_ES[monthName] || monthName;
    
    return {
      y: hDate.getFullYear(),
      m: hDate.getMonth(),
      d: hDate.getDate(),
      nombreMes,
      monthName: monthName // Nombre original en inglés
    };
  } catch (error) {
    console.error('Error converting to Hebrew date:', error);
    return null;
  }
};

// Conversión de hebreo a gregoriano
export const hebrewToGregorian = (y, m, d) => {
  try {
    const hDate = new HDate(d, m, y);
    const gregDate = hDate.greg();
    return dayjs(gregDate).tz(TIMEZONE).format('YYYY-MM-DD');
  } catch (error) {
    console.error('Error converting to Gregorian date:', error);
    return null;
  }
};

// Obtener días del mes para la grilla
export const getMonthDays = (dateISO) => {
  const date = dayjs(dateISO).tz(TIMEZONE);
  const startOfMonth = date.startOf('month');
  
  // Encontrar el domingo anterior o el mismo día si es domingo
  const firstDayOfWeek = startOfMonth.day(); // 0 = domingo, 1 = lunes, etc.
  const startOfGrid = startOfMonth.subtract(firstDayOfWeek, 'day');
  
  const days = [];
  let current = startOfGrid;
  
  // Generar 42 días (6 semanas completas)
  for (let i = 0; i < 42; i++) {
    days.push({
      date: current.format('YYYY-MM-DD'),
      dayJs: current,
      isCurrentMonth: current.isSame(date, 'month'),
      isToday: current.isSame(dayjs().tz(TIMEZONE), 'day')
    });
    current = current.add(1, 'day');
  }
  
  return days;
};

// Obtener días de la semana
export const getWeekDays = (dateISO) => {
  const date = dayjs(dateISO).tz(TIMEZONE);
  
  // Encontrar el domingo de la semana actual
  const dayOfWeek = date.day(); // 0 = domingo, 1 = lunes, etc.
  const startOfWeek = date.subtract(dayOfWeek, 'day');
  
  const days = [];
  for (let i = 0; i < 7; i++) {
    const current = startOfWeek.add(i, 'day');
    days.push({
      date: current.format('YYYY-MM-DD'),
      dayJs: current,
      isToday: current.isSame(dayjs().tz(TIMEZONE), 'day')
    });
  }
  
  return days;
};

// Formatear fecha HEBREA PRIMERO
export const formatDateHebrewFirst = (dateISO) => {
  const hebrew = gregorianToHebrew(dateISO);
  const date = dayjs(dateISO).tz(TIMEZONE);
  
  if (hebrew) {
    return `${hebrew.d} de ${hebrew.nombreMes} ${hebrew.y} (${date.format('D/M/YYYY')})`;
  }
  return date.format('dddd, D [de] MMMM [de] YYYY');
};

// Formatear fecha para mostrar (mantener original para compatibilidad)
export const formatDate = (dateISO) => {
  const date = dayjs(dateISO).tz(TIMEZONE);
  return date.format('dddd, D [de] MMMM [de] YYYY');
};

// Formatear fecha hebrea para mostrar
export const formatHebrewDate = (hebrew) => {
  if (!hebrew) return '';
  return `${hebrew.d} de ${hebrew.nombreMes} ${hebrew.y}`;
};

// Formatear fecha hebrea corta
export const formatHebrewDateShort = (hebrew) => {
  if (!hebrew) return '';
  return `${hebrew.d} ${hebrew.nombreMes}`;
};

// Obtener fecha actual
export const getTodayISO = () => {
  return dayjs().tz(TIMEZONE).format('YYYY-MM-DD');
};

// Obtener año hebreo actual
export const getCurrentHebrewYear = () => {
  const today = getTodayISO();
  const hebrew = gregorianToHebrew(today);
  return hebrew ? hebrew.y : null;
};

// Obtener el nombre del mes hebreo actual
export const getCurrentHebrewMonth = () => {
  const today = getTodayISO();
  const hebrew = gregorianToHebrew(today);
  return hebrew ? hebrew.nombreMes : null;
};

// Navegar fechas
export const navigateDate = (dateISO, direction, view) => {
  const date = dayjs(dateISO).tz(TIMEZONE);
  
  switch (view) {
    case 'month':
      return direction === 'next' 
        ? date.add(1, 'month').format('YYYY-MM-DD')
        : date.subtract(1, 'month').format('YYYY-MM-DD');
    case 'week':
      return direction === 'next'
        ? date.add(1, 'week').format('YYYY-MM-DD') 
        : date.subtract(1, 'week').format('YYYY-MM-DD');
    case 'day':
      return direction === 'next'
        ? date.add(1, 'day').format('YYYY-MM-DD')
        : date.subtract(1, 'day').format('YYYY-MM-DD');
    default:
      return dateISO;
  }
};