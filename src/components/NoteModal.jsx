import React, { useState, useEffect } from 'react';
import { useCalendarStore } from '../store/useCalendarStore';

const NoteModal = () => {
  const {
    isModalOpen,
    editingNote,
    currentDateISO,
    closeModal,
    addNote,
    updateNote
  } = useCalendarStore();
  
  const [titulo, setTitulo] = useState('');
  const [contenido, setContenido] = useState('');
  const [error, setError] = useState('');
  
  const MAX_CONTENIDO_LENGTH = 2000;
  const isEditing = !!editingNote;
  
  useEffect(() => {
    if (isModalOpen) {
      if (editingNote) {
        setTitulo(editingNote.titulo);
        setContenido(editingNote.contenido);
      } else {
        setTitulo('');
        setContenido('');
      }
      setError('');
    }
  }, [isModalOpen, editingNote]);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validación
    if (!titulo.trim()) {
      setError('El título es obligatorio');
      return;
    }
    
    if (contenido.length > MAX_CONTENIDO_LENGTH) {
      setError(`El contenido no puede exceder ${MAX_CONTENIDO_LENGTH} caracteres`);
      return;
    }
    
    try {
      if (isEditing) {
        updateNote(editingNote.id, {
          titulo: titulo.trim(),
          contenido: contenido.trim()
        });
      } else {
        addNote({
          dateISO: currentDateISO,
          titulo: titulo.trim(),
          contenido: contenido.trim()
        });
      }
      
      closeModal();
    } catch (error) {
      setError('Error al guardar la nota');
    }
  };
  
  const handleClose = () => {
    closeModal();
  };
  
  // Manejar tecla Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isModalOpen) {
        handleClose();
      }
    };
    
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isModalOpen]);
  
  if (!isModalOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={handleClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div 
          className="relative bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-slate-200">
            <h2 id="modal-title" className="text-lg font-semibold text-slate-900">
              {isEditing ? 'Editar Nota' : 'Nueva Nota'}
            </h2>
            <button
              onClick={handleClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
              aria-label="Cerrar modal"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Content */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Error message */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}
            
            {/* Title input */}
            <div>
              <label htmlFor="titulo" className="block text-sm font-medium text-slate-700 mb-2">
                Título *
              </label>
              <input
                id="titulo"
                type="text"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ingrese el título de la nota"
                autoFocus
              />
            </div>
            
            {/* Content textarea */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="contenido" className="block text-sm font-medium text-slate-700">
                  Contenido
                </label>
                <span className={`text-xs ${
                  contenido.length > MAX_CONTENIDO_LENGTH ? 'text-red-600' : 'text-slate-500'
                }`}>
                  {contenido.length}/{MAX_CONTENIDO_LENGTH}
                </span>
              </div>
              <textarea
                id="contenido"
                value={contenido}
                onChange={(e) => setContenido(e.target.value)}
                rows={6}
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                placeholder="Escriba el contenido de la nota..."
              />
            </div>
            
            {/* Actions */}
            <div className="flex items-center justify-end space-x-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                {isEditing ? 'Actualizar' : 'Guardar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NoteModal;