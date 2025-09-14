# 📅 Calendario Shalom

**Un calendario interactivo bilingüe que integra los calendarios hebreo y gregoriano con festividades judías animadas y diseño completamente responsivo.**

![Tecnologías](https://img.shields.io/badge/React-18-blue?logo=react)
![Tecnologías](https://img.shields.io/badge/Vite-Latest-purple?logo=vite)
![Tecnologías](https://img.shields.io/badge/TailwindCSS-3-cyan?logo=tailwindcss)
![Tecnologías](https://img.shields.io/badge/Zustand-State-orange)
![Tecnologías](https://img.shields.io/badge/HebCal-Core-green)

## ✨ Características Principales

### 🎯 **Calendario Dual Hebreo-Gregoriano**
- **Prioridad del calendario hebreo**: Las fechas hebreas aparecen primero y más prominentes
- **Conversión automática**: Utiliza `@hebcal/core` para conversiones precisas entre calendarios
- **Información completa**: Muestra día, mes y año hebreo junto con la fecha gregoriana
- **Zona horaria**: Configurado para America/Panama por defecto

### 🕎 **Sistema de Festividades Judías**
- **12+ festividades precargadas**: Rosh Hashaná, Yom Kippur, Janucá, Pesaj, Purim, y más
- **Emojis únicos**: Cada festividad tiene su emoji distintivo (🍎 🕯️ 🏕️ 📜 🕎)
- **Colores personalizados**: Sistema de colores único para cada festividad
- **Información completa**: Nombres en español, hebreo, y descripciones detalladas
- **Contador dinámico**: Cuenta regresiva automática para la próxima festividad

### 📱 **Diseño Súper Responsivo**
- **Mobile-First**: Dos interfaces completamente diferentes para móvil y desktop
- **Header adaptativo**: Menú hamburguesa en móvil, barra completa en desktop  
- **Calendario optimizado**: Celdas compactas en móvil, información completa en desktop
- **Vista semanal dual**: Lista vertical en móvil, grilla en desktop
- **Breakpoints inteligentes**: sm (640px+), md (768px+), lg (1024px+)

### 📝 **Gestión Avanzada de Notas**
- **CRUD completo**: Crear, editar, eliminar notas con persistencia local
- **Búsqueda inteligente**: Buscar notas por título o contenido
- **Exportar/Importar**: Sistema completo de backup en formato JSON
- **Validaciones**: Límite de caracteres con contador visual
- **Timestamps**: Fechas de creación y modificación automáticas

### 🔄 **Vistas Múltiples**
- **Vista Mes**: Grilla completa con fechas hebreas y festividades
- **Vista Semana**: Comparación semanal con información detallada
- **Vista Día**: Foco completo en un día específico con todas las notas

## 🚀 Instalación Rápida

### Prerrequisitos
- Node.js 16+ 
- npm o yarn

### Pasos de Instalación

```bash
# 1. Crear proyecto
npm create vite@latest calendario-shalom -- --template react
cd calendario-shalom

# 2. Instalar dependencias principales
npm install dayjs @internationalized/date @hebcal/core zustand

# 3. Instalar TailwindCSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss@latest init -p

# 4. Ejecutar aplicación
npm run dev
```

### Configuración de TailwindCSS

Actualiza `tailwind.config.js`:
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,jsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── Header.jsx                 # Header responsivo con navegación
│   ├── ViewSwitcher.jsx          # Selector de vistas (Mes/Semana/Día)
│   ├── DatePicker.jsx            # Selector de fechas bilingüe
│   ├── CalendarMonth.jsx         # Vista mensual con grilla
│   ├── CalendarWeek.jsx          # Vista semanal adaptativa
│   ├── CalendarDay.jsx           # Vista diaria detallada
│   ├── DayCell.jsx               # Celda individual de día
│   ├── NextFestivalCountdown.jsx # Contador dinámico de festividades
│   ├── FestividadIndicator.jsx   # Indicador visual de festividades
│   ├── NoteModal.jsx             # Modal para crear/editar notas
│   ├── NoteList.jsx              # Lista de notas del día
│   └── EmptyState.jsx            # Estado vacío amigable
├── data/
│   └── festividades.json         # Base de datos de festividades judías
├── lib/
│   ├── dates.js                  # Utilidades de fechas y conversiones
│   ├── festividades.js           # Lógica de festividades y cálculos
│   └── storage.js                # Persistencia local y export/import
├── store/
│   └── useCalendarStore.js       # Estado global con Zustand
├── App.jsx                       # Componente principal
├── main.jsx                      # Punto de entrada
└── index.css                     # Estilos globales y fuentes
```

## 🎨 Tecnologías y Dependencias

### **Frontend Core**
- **React 18**: Framework principal con hooks modernos
- **Vite**: Build tool rápido y moderno
- **TailwindCSS**: Framework de CSS utility-first

### **Manejo de Estado**
- **Zustand**: Estado global ligero y eficiente
- **localStorage**: Persistencia local sin backend

### **Fechas y Calendarios**
- **dayjs**: Librería moderna para manejo de fechas
- **@hebcal/core**: Conversiones precisas calendario hebreo
- **@internationalized/date**: Internacionalización de fechas

### **Fuentes y Tipografía**
- **Inter**: Fuente principal moderna
- **Noto Sans Hebrew**: Tipografía hebrea de Google Fonts

## ⚙️ Configuración Avanzada

### Zona Horaria
```js
// En src/lib/dates.js
const TIMEZONE = 'America/Panama'; // Configurable
```

### Idiomas Soportados
- **Español**: Interfaz principal y nombres de meses/días
- **Hebreo**: Nombres de días, meses y festividades

### Estructura de Festividades
```json
{
  "id": "rosh-hashana",
  "nombre": "Rosh Hashaná",
  "nombreHebreo": "ראש השנה",
  "descripcion": "Año Nuevo Judío",
  "emoji": "🍎",
  "color": "#FF6B6B",
  "duracion": 2,
  "fechaHebrea": { "mes": "Tishrei", "dia": 1 },
  "tipo": "festividad_mayor"
}
```

## 🔧 Personalización

### Agregar Nuevas Festividades
1. Edita `src/data/festividades.json`
2. Agrega la nueva festividad con la estructura requerida
3. El sistema automáticamente la detectará y mostrará

### Cambiar Colores y Temas
- Modifica los colores en `festividades.json`
- Personaliza TailwindCSS en `tailwind.config.js`
- Ajusta estilos en `src/index.css`

### Modificar Idiomas
- Actualiza arrays de nombres en `src/lib/dates.js`
- Modifica textos de interfaz en los componentes
- Cambia configuración de dayjs para otros idiomas

## 📱 Características Responsivas

### Móvil (< 768px)
- **Header compacto** con menú hamburguesa
- **Calendario minimalista** con celdas cuadradas
- **Vista semanal** en lista vertical
- **Controles** en menú desplegable
- **Búsqueda** en panel expandible

### Desktop (768px+)
- **Header completo** con gradientes
- **Calendario detallado** con fechas hebreas prominentes
- **Vista semanal** en grilla de 7 columnas
- **Controles distribuidos** en la interfaz
- **Información completa** siempre visible

## 🎯 Características Técnicas

### **Rendimiento**
- Memorización con `useMemo` para cálculos pesados
- Componentes optimizados para re-renders mínimos
- Lazy loading de festividades

### **Accesibilidad**
- Navegación por teclado completa
- Labels ARIA apropiados
- Contraste de colores accesible
- Foco visual claro

### **Manejo de Errores**
- Try-catch en conversiones de fechas
- Validación de datos importados
- Estados de carga y error

### **Persistencia de Datos**
```js
// Estructura de nota guardada
{
  id: "unique_id",
  dateISO: "2025-09-14",
  hebrew: { y: 5785, m: 6, d: 22, nombreMes: "Elul" },
  titulo: "Mi nota",
  contenido: "Contenido de la nota",
  creadaEnISO: "2025-09-14T10:30:00.000Z",
  actualizadaEnISO: "2025-09-14T10:30:00.000Z"
}
```

## 🎪 Festividades Incluidas

| Festividad | Emoji | Mes Hebreo | Descripción |
|------------|-------|------------|-------------|
| **Rosh Hashaná** | 🍎 | Tishrei | Año Nuevo Judío |
| **Yom Kippur** | 🕯️ | Tishrei | Día del Perdón |
| **Sucot** | 🏕️ | Tishrei | Fiesta de los Tabernáculos |
| **Simjat Torá** | 📜 | Tishrei | Alegría de la Torá |
| **Janucá** | 🕎 | Kislev | Festival de las Luces |
| **Tu BiShvat** | 🌳 | Shvat | Año Nuevo de los Árboles |
| **Purim** | 🎭 | Adar | Festival de las Suertes |
| **Pesaj** | 🍷 | Nisán | Pascua Judía |
| **Lag BaOmer** | 🔥 | Iyar | 33º día del Ómer |
| **Shavot** | 🌾 | Siván | Pentecostés |
| **Tisha B'Av** | 💔 | Av | 9 de Av - Día de Luto |
| **Selichot** | 🙏 | Elul | Oraciones Penitenciales |

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo con hot reload

# Producción
npm run build        # Build optimizado para producción
npm run preview      # Preview del build de producción

# Linting y formateo
npm run lint         # Verificar código con ESLint
```

## 🔍 Testing

### Verificación Manual
1. **Responsividad**: Redimensiona ventana entre móvil/desktop
2. **Festividades**: Verifica que aparezcan correctamente
3. **Notas**: Crear, editar, eliminar y buscar
4. **Navegación**: Probar todas las vistas y controles
5. **Persistencia**: Recargar página y verificar datos

### Fechas de Prueba
- **14 Sep 2025**: Verificar día actual marcado
- **Oct 2025**: Comprobar Rosh Hashaná y Yom Kippur  
- **Dic 2025**: Verificar Janucá
- **Mar 2026**: Comprobar Purim

## 🤝 Contribución

### Cómo Contribuir
1. **Fork** el repositorio
2. **Crea** una rama para tu feature: `git checkout -b nueva-caracteristica`
3. **Commit** tus cambios: `git commit -m 'Agregar nueva característica'`
4. **Push** a la rama: `git push origin nueva-caracteristica`
5. **Abre** un Pull Request

### Tipos de Contribución
- 🐛 **Bug fixes**: Corrección de errores
- ✨ **Features**: Nuevas funcionalidades  
- 📝 **Documentación**: Mejoras al README
- 🎨 **UI/UX**: Mejoras visuales
- 🌍 **i18n**: Soporte para más idiomas
- ⚡ **Performance**: Optimizaciones

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🙏 Agradecimientos

- **@hebcal/core**: Por las conversiones precisas de calendario hebreo
- **Comunidad React**: Por el ecosistema y herramientas
- **TailwindCSS**: Por el sistema de diseño flexible
- **Google Fonts**: Por las fuentes hebreas Noto Sans

## 💡 Ideas para Futuras Características

- [ ] **Múltiples idiomas**: Inglés, francés, portugués
- [ ] **Temas personalizados**: Modo oscuro, colores customizables
- [ ] **Sincronización**: Google Calendar, Outlook
- [ ] **Notificaciones**: Recordatorios de festividades y notas
- [ ] **Parashá semanal**: Lectura semanal de la Torá
- [ ] **Horarios de oración**: Integración con horarios locales
- [ ] **Eventos comunitarios**: Sistema de eventos compartidos
- [ ] **PWA**: Instalación como aplicación móvil

---

## ⭐ Nota Importante

> **"No olvides ayudar al prójimo"**
>
> Este proyecto busca fomentar la colaboración y el apoyo mutuo en la comunidad. Si encuentras valor en este calendario, considera:
> - ⭐ **Dar una estrella** al repositorio
> - 🐛 **Reportar bugs** que encuentres
> - 💡 **Sugerir mejoras**
> - 🤝 **Contribuir con código**
> - 📢 **Compartir** con otros que puedan beneficiarse

---

**Desarrollado con ❤️ para la comunidad judía y todos los que valoran la inclusión cultural**

![Calendario Shalom](https://img.shields.io/badge/Calendario-Shalom-gold?style=for-the-badge)