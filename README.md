
# Calendario Shalom

Bienvenido/a al proyecto **Calendario Shalom**.

Este es un calendario interactivo desarrollado en React que permite visualizar días, semanas y meses, así como gestionar festividades y notas personalizadas. El objetivo es ofrecer una herramienta flexible y abierta para la comunidad, promoviendo la colaboración y el apoyo mutuo.

## Funcionalidades principales

- **Vista de Mes, Semana y Día:** Cambia entre diferentes vistas para navegar fácilmente por el calendario.
- **Gestión de Festividades:** Visualiza festividades importantes, incluyendo indicadores y cuentas regresivas para eventos como Rosh Hashaná.
- **Notas y Recordatorios:** Agrega, edita y elimina notas personales en cualquier día del calendario.
- **Selector de Fecha:** Utiliza el selector para saltar rápidamente a cualquier fecha.
- **Estado Vacío:** Muestra un mensaje amigable cuando no hay eventos o notas para el día seleccionado.
- **Persistencia Local:** Toda la información se guarda en el almacenamiento local del navegador, permitiendo que tus datos permanezcan aunque recargues la página.

## Estructura del proyecto

- `src/components/`: Componentes reutilizables del calendario (días, semanas, meses, notas, indicadores, etc.).
- `src/data/festividades.json`: Archivo con la información de las festividades.
- `src/lib/`: Funciones auxiliares para manejo de fechas, festividades y almacenamiento.
- `src/store/useCalendarStore.js`: Estado global del calendario usando un store personalizado.

## Personalización

Este proyecto está pensado para ser modificado y adaptado según tus necesidades:
- Puedes agregar, quitar o modificar festividades en `src/data/festividades.json`.
- Personaliza los estilos en los archivos `.css`.
- Modifica o extiende los componentes en `src/components/`.
- Cambia la lógica de almacenamiento o manejo de fechas en `src/lib/`.

## Instalación y uso

1. Clona este repositorio.
2. Instala las dependencias:
	```bash
	npm install
	```
3. Inicia la aplicación:
	```bash
	npm run dev
	```

## Contribución

¡Siéntete libre de modificar cualquier atributo del proyecto! Este calendario es para ti y para la comunidad. Si mejoras el código, agrega nuevas funcionalidades o encuentras errores, no dudes en contribuir.

## Nota importante

> **No olvides ayudar al prójimo.**
>
> Este proyecto busca fomentar la colaboración y el apoyo mutuo. Si puedes, comparte tus mejoras y ayuda a otros usuarios.

---

Desarrollado con ❤️ para la comunidad.
