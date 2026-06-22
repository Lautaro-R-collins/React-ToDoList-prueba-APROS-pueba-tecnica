# React ToDoList — Prueba Técnica APROS

## Descripción

Aplicación ToDoList construida con React (Vite) como prueba técnica para APROS. Permite agregar, listar, marcar y eliminar tareas, además de mostrar estadísticas básicas. El proyecto está organizado con componentes reutilizables y utiliza un contexto para el manejo global del estado de tareas.

## Demo rápido

- Instalar dependencias: `npm install`
- Ejecutar en modo desarrollo: `npm run dev`
- Abrir en el navegador: `http://localhost:5173` (por defecto con Vite)

## Características

- Agregar nuevas tareas con título y descripción.
- Marcar tareas como completadas.
- Eliminar tareas.
- Visualizar estadísticas básicas (total, completadas, pendientes).
- Arquitectura basada en componentes y contexto para estado global.

## Tecnologías

- React
- Vite
- JavaScript (JSX)
- CSS

## Scripts disponibles

- `npm install` — Instala dependencias.
- `npm run dev` — Inicia el servidor de desarrollo (Vite).
- `npm run build` — Genera la versión de producción.
- `npm run preview` — Previsualiza la build de producción.

## Instalación y ejecución (local)

1. Clona el repositorio:

   git clone <url-del-repo>

2. Entra al directorio del proyecto:

   cd React-ToDoList-prueba-APROS\ pueba\ tecnica

3. Instala dependencias:

   npm install

4. Ejecuta en modo desarrollo:

   npm run dev

5. Abre el navegador en `http://localhost:5173`.

## Estructura del proyecto (resumen)

- `index.html` — Entrada HTML.
- `package.json` — Scripts y dependencias.
- `vite.config.js` — Configuración de Vite.
- `src/` — Código fuente:
  - `main.jsx` — Punto de entrada de React.
  - `App.jsx` — Componente raíz.
  - `App.css`, `index.css` — Estilos globales.
  - `assets/` — Recursos estáticos.
  - `components/` — Componentes principales:
    - `FormularioAgregarTarea.jsx` — Formulario para crear tareas.
    - `ListaTareas.jsx` — Lista que renderiza `ItemTarea`.
    - `ItemTarea.jsx` — Representa una tarea individual.
    - `EstadisticasTareas.jsx` — Muestra estadísticas de las tareas.
    - `layout/` — `Header.jsx`, `Footer.jsx`, `Layout.jsx` para la estructura visual.
  - `context/` — `TaskContext.jsx` para el manejo global de estado.
  - `data/` — `tareasIniciales.js` con datos de ejemplo.

## Componentes y responsabilidades

- `TaskContext.jsx`: maneja el estado global (lista de tareas, acciones para agregar, eliminar y alternar estado).
- `FormularioAgregarTarea.jsx`: valida y envía nuevas tareas al contexto.
- `ListaTareas.jsx` / `ItemTarea.jsx`: renderizan la lista y permiten acciones sobre cada tarea.
- `EstadisticasTareas.jsx`: calcula y muestra totales y porcentajes.

## Buenas prácticas y notas de implementación

- El proyecto usa Context API para evitar prop-drilling y mantener componente raíz limpio.
- Los componentes están organizados por responsabilidad para facilitar pruebas y reutilización.
- Se recomienda agregar manejo de persistencia (localStorage) y pruebas unitarias en futuras iteraciones.




