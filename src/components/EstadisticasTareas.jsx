import { useMemo } from 'react';
import { useTasks } from '../context/TaskContext';

// Componente: EstadisticasTareas
// Muestra el total de tareas, las completadas y las pendientes

function EstadisticasTareas() {
  const { tareas } = useTasks();

  const stats = useMemo(() => {
    const total = tareas.length;
    const completadas = tareas.filter((t) => t.completada).length;
    const pendientes = total - completadas;
    const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100);

    return { total, completadas, pendientes, porcentaje };
  }, [tareas]);

  const statsData = [
    { label: 'Total', value: stats.total, className: '' },
    { label: 'Completadas', value: stats.completadas, className: 'success' },
    { label: 'Pendientes', value: stats.pendientes, className: 'pending' }
  ];

  return (
    <>
      {/* Tarjetas de estadísticas */}
      <div className="stats">
        {statsData.map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className={`stat-number ${stat.className}`}>{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Barra de progreso */}
      <div className="progress-section">
        <div className="progress-header">
          <span className="progress-title">Progreso general</span>
          <span className="progress-pct">{stats.porcentaje}%</span>
        </div>
        <div className="progress-bar-track">
          <div
            className="progress-bar-fill"
            style={{ width: `${stats.porcentaje}%` }}
          />
        </div>
      </div>
    </>
  );
}

export default EstadisticasTareas;
