import PropTypes from 'prop-types';
import { useTasks } from '../context/TaskContext';

// Componente: ItemTarea

function ItemTarea({ tarea }) {
  const { toggleTarea, eliminarTarea } = useTasks();

  return (
    <div
      className={`task-item ${tarea.completada ? 'completed' : ''}`}
      onClick={() => toggleTarea(tarea.id)}
      role="listitem"
      aria-label={`Tarea: ${tarea.texto}. Estado: ${tarea.completada ? 'completada' : 'pendiente'}`}
    >
      {/* Checkbox */}
      <div className="checkbox-wrap" aria-hidden="true">
        <span className="checkbox-icon">✓</span>
      </div>

      {/* Texto de la tarea */}
      <span className="task-text">{tarea.texto}</span>

      {/* Botón eliminar */}
      <div className="task-actions">
        <button
          className="btn-delete"
          onClick={(e) => {
            e.stopPropagation(); // Evita que el click llegue al toggle
            eliminarTarea(tarea.id);
          }}
          aria-label={`Eliminar tarea: ${tarea.texto}`}
          title="Eliminar tarea"
        >
          X
        </button>
      </div>
    </div>
  );
}

ItemTarea.propTypes = {
  tarea: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
    texto: PropTypes.string.isRequired,
    completada: PropTypes.bool.isRequired,
  }).isRequired,
};

export default ItemTarea;
