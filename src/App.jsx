import React, { useEffect } from 'react';
import { useCalendarStore } from './store/useCalendarStore';
import { dayJsConfig } from './lib/dates';
import Header from './components/Header';
import CalendarMonth from './components/CalendarMonth';
import CalendarWeek from './components/CalendarWeek';
import CalendarDay from './components/CalendarDay';
import NoteModal from './components/NoteModal';
import NoteList from './components/NoteList';
import NextFestivalCountdown from './components/NextFestivalCountdown';

// Configurar dayjs al inicializar la app
dayJsConfig();

const App = () => {
  const { currentView, getFilteredNotes, searchQuery } = useCalendarStore();
  
  const searchResults = getFilteredNotes();
  const showSearchResults = searchQuery.length > 0;
  
  const renderMainContent = () => {
    if (showSearchResults) {
      return (
        <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 mb-4">
            Resultados de búsqueda ({searchResults.length})
          </h2>
          <NoteList notes={searchResults} showDate={true} />
        </div>
      );
    }
    
    switch (currentView) {
      case 'month':
        return <CalendarMonth />;
      case 'week':
        return <CalendarWeek />;
      case 'day':
        return <CalendarDay />;
      default:
        return <CalendarMonth />;
    }
  };
  
  return (
    <div className="min-h-screen bg-slate-100">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {/* Cuenta regresiva DINÁMICA para la próxima festividad - RESPONSIVA */}
        <NextFestivalCountdown />
        
        {renderMainContent()}
      </main>
      
      <NoteModal />
    </div>
  );
};

export default App;