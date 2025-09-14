import React, { useState } from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { getTodayISO, navigateDate, getCurrentHebrewYear } from '../lib/dates';
import { exportNotesToJSON, importNotesFromJSON } from '../lib/storage';
import ViewSwitcher from './ViewSwitcher';
import DatePicker from './DatePicker';

const Header = () => {
  const {
    currentDateISO,
    currentView,
    setCurrentDate,
    searchQuery,
    setSearchQuery,
    exportNotes,
    importNotes
  } = useCalendarStore();
  
  const [importing, setImporting] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentHebrewYear = getCurrentHebrewYear();
  
  const handleNavigation = (direction) => {
    const newDate = navigateDate(currentDateISO, direction, currentView);
    setCurrentDate(newDate);
  };
  
  const handleToday = () => {
    setCurrentDate(getTodayISO());
  };
  
  const handleExport = () => {
    const notas = exportNotes();
    exportNotesToJSON(notas);
  };
  
  const handleImport = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    setImporting(true);
    try {
      const importedNotes = await importNotesFromJSON(file);
      const count = importNotes(importedNotes);
      alert(`Se importaron ${count} notas nuevas exitosamente.`);
    } catch (error) {
      alert('Error al importar notas: ' + error.message);
    }
    setImporting(false);
    event.target.value = '';
  };
  
  const getViewTitle = () => {
    switch (currentView) {
      case 'month':
        return 'Vista de Mes';
      case 'week':
        return 'Vista de Semana';
      case 'day':
        return 'Vista de Día';
      default:
        return '';
    }
  };
  
  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl">
      <div className="max-w-7xl mx-auto">
        {/* Barra principal del header - RESPONSIVA */}
        <div className="px-4 sm:px-6 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
            {/* Logo y título principal */}
            <div className="flex items-center space-x-3 sm:space-x-6">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg flex items-center justify-center">
                  <svg className="w-4 h-4 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
                    Calendario Shalom
                  </h1>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 text-xs sm:text-sm text-slate-300">
                    <span>Año Hebreo {currentHebrewYear}</span>
                    <span className="hidden sm:inline">•</span>
                    <span>{getViewTitle()}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Controles de exportar/importar - OCULTOS EN MÓVIL */}
            <div className="hidden md:flex items-center space-x-3">
              <button
                onClick={handleExport}
                className="px-3 sm:px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 transform hover:scale-105 shadow-lg"
                aria-label="Exportar notas"
              >
                <div className="flex items-center space-x-2">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Exportar</span>
                </div>
              </button>
              
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                  disabled={importing}
                />
                <div className="px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 transform hover:scale-105 shadow-lg">
                  <div className="flex items-center space-x-2">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                    </svg>
                    <span>{importing ? 'Importando...' : 'Importar'}</span>
                  </div>
                </div>
              </label>

              {/* Botón de menú móvil */}
              <button
                className="md:hidden p-2 rounded-md hover:bg-slate-700"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Barra de navegación y controles - RESPONSIVA */}
        <div className="border-t border-slate-700 bg-slate-800/50 px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between space-y-4 lg:space-y-0">
            {/* Controles de navegación */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-6 w-full lg:w-auto">
              {/* Navegación temporal */}
              <div className="flex items-center space-x-2 bg-slate-700/50 rounded-lg p-1">
                <button
                  onClick={() => handleNavigation('prev')}
                  className="p-1.5 sm:p-2 hover:bg-slate-600 rounded-md transition-colors"
                  aria-label="Período anterior"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <button
                  onClick={handleToday}
                  className="px-3 sm:px-4 py-1.5 sm:py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-md text-xs sm:text-sm font-medium transition-all duration-200 transform hover:scale-105 shadow-md"
                >
                  Hoy
                </button>
                
                <button
                  onClick={() => handleNavigation('next')}
                  className="p-1.5 sm:p-2 hover:bg-slate-600 rounded-md transition-colors"
                  aria-label="Período siguiente"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              
              {/* Selector de vista */}
              <ViewSwitcher />
              
              {/* Selector de fecha */}
              <DatePicker />
            </div>
            
            {/* Búsqueda */}
            <div className="flex items-center w-full lg:w-auto">
              <div className="relative w-full lg:w-80">
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Buscar en notas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Menú móvil desplegable */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-700 bg-slate-800/50 px-4 py-4">
            <div className="flex flex-col space-y-3">
              <button
                onClick={handleExport}
                className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm font-medium transition-colors w-full"
                aria-label="Exportar notas"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Exportar Notas</span>
              </button>
              
              <label className="cursor-pointer">
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImport}
                  className="hidden"
                  disabled={importing}
                />
                <div className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors w-full">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
                  </svg>
                  <span>{importing ? 'Importando...' : 'Importar Notas'}</span>
                </div>
              </label>
            </div>
          </div>
        )}
      </div>
      
      {/* Nota informativa mejorada */}
      <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-t border-slate-700/50 px-4 sm:px-6 py-2 sm:py-3">
        <div className="flex items-center justify-center space-x-2">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
          <p className="text-xs sm:text-sm text-slate-300 text-center">
            Los días hebreos comienzan al anochecer. Esta aplicación usa medianoche local para simplificar la visualización.
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;