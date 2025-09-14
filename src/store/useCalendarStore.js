import { create } from 'zustand';
import { loadNotes, saveNotes, generateNoteId } from '../lib/storage';
import { getTodayISO, gregorianToHebrew } from '../lib/dates';

export const useCalendarStore = create((set, get) => ({
  // Estado
  currentDateISO: getTodayISO(),
  currentView: 'month',
  notas: loadNotes(),
  searchQuery: '',
  isModalOpen: false,
  editingNote: null,
  
  // Acciones básicas
  setCurrentDate: (dateISO) => set({ currentDateISO: dateISO }),
  setCurrentView: (view) => set({ currentView: view }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  // Modal
  openModal: (note = null) => set({ isModalOpen: true, editingNote: note }),
  closeModal: () => set({ isModalOpen: false, editingNote: null }),
  
  // Notas CRUD
  addNote: (noteData) => {
    const { notas } = get();
    const hebrew = gregorianToHebrew(noteData.dateISO);
    const now = new Date().toISOString();
    
    const newNote = {
      id: generateNoteId(),
      dateISO: noteData.dateISO,
      hebrew,
      titulo: noteData.titulo,
      contenido: noteData.contenido,
      creadaEnISO: now,
      actualizadaEnISO: now
    };
    
    const updatedNotes = [...notas, newNote];
    saveNotes(updatedNotes);
    set({ notas: updatedNotes });
    
    return newNote;
  },
  
  updateNote: (noteId, updates) => {
    const { notas } = get();
    const updatedNotes = notas.map(note => 
      note.id === noteId 
        ? { ...note, ...updates, actualizadaEnISO: new Date().toISOString() }
        : note
    );
    
    saveNotes(updatedNotes);
    set({ notas: updatedNotes });
  },
  
  removeNote: (noteId) => {
    const { notas } = get();
    const updatedNotes = notas.filter(note => note.id !== noteId);
    saveNotes(updatedNotes);
    set({ notas: updatedNotes });
  },
  
  // Obtener notas filtradas
  getNotesForDate: (dateISO) => {
    const { notas } = get();
    return notas.filter(note => note.dateISO === dateISO);
  },
  
  getNotesForDateRange: (startISO, endISO) => {
    const { notas } = get();
    return notas.filter(note => note.dateISO >= startISO && note.dateISO <= endISO);
  },
  
  getFilteredNotes: () => {
    const { notas, searchQuery } = get();
    if (!searchQuery) return notas;
    
    const query = searchQuery.toLowerCase();
    return notas.filter(note => 
      note.titulo.toLowerCase().includes(query) ||
      note.contenido.toLowerCase().includes(query)
    );
  },
  
  // Import/Export
  importNotes: (newNotes) => {
    const { notas } = get();
    // Filtrar notas duplicadas por ID
    const existingIds = new Set(notas.map(n => n.id));
    const uniqueNewNotes = newNotes.filter(n => !existingIds.has(n.id));
    
    const updatedNotes = [...notas, ...uniqueNewNotes];
    saveNotes(updatedNotes);
    set({ notas: updatedNotes });
    
    return uniqueNewNotes.length;
  },
  
  exportNotes: () => {
    const { notas } = get();
    return notas;
  }
}));