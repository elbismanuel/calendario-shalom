import React from 'react';
import { useCalendarStore } from '../store/useCalendarStore';
import { formatHebrewDateShort } from '../lib/dates';
import EmptyState from './EmptyState';

const NoteList = ({ notes, showDate = false }) => {
  const { openModal, removeNote } = useCalendarStore();
  
  if (notes.length === 0) {
    return <EmptyState />;
  }
  
  const handleEdit = (note) => {
    openModal(note);
  };
  
  const handleDelete = (noteId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
      removeNote(noteId);
    }
  };
  
  return (
    <div className="space-y-4">
      {notes.map((note) => (
        <div
          key={note.id}
          className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <h4 className="text-base font-semibold text-slate-900 truncate">
                  {note.titulo}
                </h4>
                {showDate && note.hebrew && (
                  <span className="text-sm text-slate-500 bg-slate-100 px-2 py-1 rounded">
                    {formatHebrewDateShort(note.hebrew)}
                  </span>
                )}
              </div>
              
              <p className="text-slate-700 text-sm leading-relaxed mb-3 whitespace-pre-wrap">
                {note.contenido}
              </p>
              
              <div className="text-xs text-slate-500">
                <span>Creada: {new Date(note.creadaEnISO).toLocaleString('es-ES')}</span>
                {note.actualizadaEnISO !== note.creadaEnISO && (
                  <span className="ml-4">
                    Modificada: {new Date(note.actualizadaEnISO).toLocaleString('es-ES')}
                  </span>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-2 ml-4">
              <button
                onClick={() => handleEdit(note)}
                className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                aria-label="Editar nota"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              
              <button
                onClick={() => handleDelete(note.id)}
                className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                aria-label="Eliminar nota"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NoteList;