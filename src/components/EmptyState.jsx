import React from 'react';
import { useCalendarStore } from '../store/useCalendarStore';

const EmptyState = () => {
  const { openModal, searchQuery } = useCalendarStore();
  
  const handleNewNote = () => {
    openModal();
  };
  
  if (searchQuery) {
    return (
      <div className="text-center py-12">
        <svg className="mx-auto h-16 w-16 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <h3 className="mt-4 text-lg font-medium text-slate-900">Sin resultados</h3>
        <p className="mt-2 text-slate-600">
          No se encontraron notas que coincidan con "{searchQuery}"
        </p>
      </div>
    );
  }
  
  return (
    <div className="text-center py-12">
      <svg className="mx-auto h-16 w-16 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      <h3 className="mt-4 text-lg font-medium text-slate-900">No hay notas</h3>
      <p className="mt-2 text-slate-600">
        Comienza creando tu primera nota para este día
      </p>
      <button
        onClick={handleNewNote}
        className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Nueva Nota
      </button>
    </div>
  );
};

export default EmptyState;