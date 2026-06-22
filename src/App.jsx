import './App.css';

import Layout from './components/layout/Layout';
import EstadisticasTareas from './components/EstadisticasTareas';
import FormularioAgregarTarea from './components/FormularioAgregarTarea';
import ListaTareas from './components/ListaTareas';

function App() {
  return (
    <Layout>
      <EstadisticasTareas />
      <FormularioAgregarTarea />
      <ListaTareas />
    </Layout>
  );
}

export default App;
