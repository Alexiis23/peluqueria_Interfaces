/**
 * ==============================================================================
 * ARCHIVO: App.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTE ARCHIVO?
 * Es el enrutador principal de la aplicación. Configura la navegación mediante
 * 'react-router-dom', asociando cada ruta URL (/ , /servicios, /tienda, /auth)
 * con su respectiva página/vista, todo envuelto bajo un diseño común (MainLayout).
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - './layouts/MainLayout.jsx': Componente esqueleto que contiene el Header y Footer
 *   comunes, insertando cada página en su interior mediante <Outlet />.
 * - './pages/Home/Home.jsx': Vista de inicio cargada en la ruta raíz ('/').
 * - './pages/Servicios/Servicios.jsx': Vista de catálogo de servicios ('/servicios').
 * - './pages/Tienda/Tienda.jsx': Vista de catálogo de productos/tienda ('/tienda').
 * - './pages/Auth/Auth.jsx': Vista de autenticación (Login/Registro) ('/auth').
 * - Es importado por: 'src/main.jsx'.
 * ==============================================================================
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home/Home';
import Servicios from './pages/Servicios/Servicios';
import Tienda from './pages/Tienda/Tienda';
import Auth from './pages/Auth/Auth';

function App() {
  return (
    // Router provee el contexto de navegación por historial en el navegador
    <Router>
      {/* Routes evalúa y renderiza la primera ruta que coincida con la URL actual */}
      <Routes>
        {/* Ruta contenedora: MainLayout renderiza el Header y Footer permanentes */}
        <Route element={<MainLayout />}>
          {/* Rutas anidadas que se insertan dentro del <Outlet /> de MainLayout */}
          <Route path="/" element={<Home />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/tienda" element={<Tienda />} />
          <Route path="/auth" element={<Auth />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
