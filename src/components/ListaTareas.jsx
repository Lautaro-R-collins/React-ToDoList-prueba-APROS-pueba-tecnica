import ItemTarea from './ItemTarea';
import { useTasks } from '../context/TaskContext';

// Filtros disponibles
const FILTROS = [
  { valor: 'todas', label: 'Todas' },
  { valor: 'pendientes', label: 'Pendientes' },
  { valor: 'completadas', label: 'Completadas' },
];

// Componente: ListaTareas
function ListaTareas() {
  const { tareasFiltradas, filtro, setFiltro } = useTasks();

  return (
    <div>
      {/* Tabs de filtro */}
      <div className="filters" role="tablist" aria-label="Filtrar tareas">
        {FILTROS.map((f) => (
          <button
            key={f.valor}
            className={`filter-btn ${filtro === f.valor ? 'active' : ''}`}
            onClick={() => setFiltro(f.valor)}
            role="tab"
            aria-selected={filtro === f.valor}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Lista de tareas */}
      <div className="task-list" role="list" aria-label="Lista de tareas" style={{ marginTop: '12px' }}>
        {tareasFiltradas.length === 0 ? (
          <div className="task-list-empty">
            <span className="empty-icon">
              {filtro === 'completadas' ? '🏆' : filtro === 'pendientes' ? '🎉' : '📝'}
            </span>
            <p>
              {filtro === 'completadas'
                ? 'No hay tareas completadas aún.'
                : filtro === 'pendientes'
                ? '¡Todo completado! Buen trabajo.'
                : 'No hay tareas. ¡Agregá una!'}
            </p>
          </div>
        ) : (
          tareasFiltradas.map((tarea) => (
            <ItemTarea
              key={tarea.id}
              tarea={tarea}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default ListaTareas;
