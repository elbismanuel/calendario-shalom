const STORAGE_KEY = 'notasCalendarioShalomV1';

// Generar ID único para notas
export const generateNoteId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
};

// Cargar notas desde localStorage
export const loadNotes = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading notes from localStorage:', error);
    return [];
  }
};

// Guardar notas en localStorage
export const saveNotes = (notas) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notas));
    return true;
  } catch (error) {
    console.error('Error saving notes to localStorage:', error);
    return false;
  }
};

// Exportar notas a JSON
export const exportNotesToJSON = (notas) => {
  try {
    const dataStr = JSON.stringify({
      version: 1,
      exportDate: new Date().toISOString(),
      notas
    }, null, 2);
    
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `calendario-shalom-notas-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
    return true;
  } catch (error) {
    console.error('Error exporting notes:', error);
    return false;
  }
};

// Importar notas desde JSON
export const importNotesFromJSON = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        
        // Validar estructura
        if (!data.notas || !Array.isArray(data.notas)) {
          throw new Error('Formato de archivo inválido');
        }
        
        // Validar cada nota
        const validNotes = data.notas.filter(nota => {
          return nota.id && nota.dateISO && nota.titulo && nota.contenido;
        });
        
        resolve(validNotes);
      } catch (error) {
        reject(new Error('Error al procesar el archivo: ' + error.message));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Error al leer el archivo'));
    };
    
    reader.readAsText(file);
  });
};