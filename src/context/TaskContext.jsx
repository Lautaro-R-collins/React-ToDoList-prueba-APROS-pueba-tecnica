/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext, useCallback, useMemo } from 'react';
import tareasIniciales from '../data/tareasIniciales';

// Creamos el contexto y lo exportamos
export const TaskContext = createContext();

// Hook personalizado para usar el contexto más fácilmente
export const useTasks = () => {
  return useContext(TaskContext);
};

// Proveedor del contexto que envuelve a la aplicación
export const TaskProvider = ({ children }) => {
  const [tareas, setTareas] = useState(tareasIniciales);
  const [filtro, setFiltro] = useState('todas');

  const agregarTarea = useCallback((texto) => {
    const nuevaTarea = {
      id: Date.now(),
      texto,
      completada: false,
    };
    setTareas((prev) => [nuevaTarea, ...prev]);
  }, []);

  const toggleTarea = useCallback((id) => {
    setTareas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completada: !t.completada } : t
      )
    );
  }, []);

  const eliminarTarea = useCallback((id) => {
    setTareas((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const tareasFiltradas = useMemo(() => {
    return tareas.filter((t) => {
      if (filtro === 'pendientes') return !t.completada;
      if (filtro === 'completadas') return t.completada;
      return true;
    });
  }, [tareas, filtro]);

  // Valores y funciones expuestas al resto de la app
  const value = useMemo(() => ({
    tareas,
    tareasFiltradas,
    filtro,
    setFiltro,
    agregarTarea,
    toggleTarea,
    eliminarTarea,
  }), [tareas, tareasFiltradas, filtro, agregarTarea, toggleTarea, eliminarTarea]);

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
