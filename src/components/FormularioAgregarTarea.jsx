import { useState } from 'react';
import { useTasks } from '../context/TaskContext';

// Componente: FormularioAgregarTarea
// Permite al usuario escribir y agregar una nueva tarea

function FormularioAgregarTarea() {
  const [texto, setTexto] = useState('');
  const { agregarTarea } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();
    const textoLimpio = texto.trim();
    if (!textoLimpio) return;
    agregarTarea(textoLimpio);
    setTexto('');
  };

  return (
    <div className="form-card">
      <p className="form-title">➕ Nueva tarea</p>
      <form className="form-row" onSubmit={handleSubmit}>
        <input
          className="task-input"
          type="text"
          placeholder="¿Qué necesitás hacer hoy?"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          maxLength={120}
          aria-label="Descripción de la nueva tarea"
        />
        <button
          type="submit"
          className="btn-add"
          disabled={!texto.trim()}
          aria-label="Agregar tarea"
        >
          Agregar
        </button>
      </form>
    </div>
  );
}

export default FormularioAgregarTarea;
