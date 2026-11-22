/**
 * ==============================================================================
 * ARCHIVO: MainLayout.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTE ARCHIVO?
 * Actúa como la plantilla o estructura base compartida por todas las páginas.
 * Garantiza que elementos fijos como la barra de navegación superior (Header)
 * y el pie de página (Footer) se mantengan visibles en todo momento, inyectando
 * el contenido de la página actual en medio a través de <Outlet />.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - 'react-router-dom': Provee el componente <Outlet />, que es el marcador de
 *   posición dinámico donde se monta la página activa según la ruta de URL.
 * - '../components/Header/Header.jsx': Barra de navegación principal del sitio.
 * - '../components/Footer/Footer.jsx': Pie de página con enlaces y derechos reservados.
 * - Es importado por: 'src/App.jsx' para envolver todas las rutas de la web.
 * ==============================================================================
 */

import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';

const MainLayout = () => {
  return (
    <>
      {/* 1. Cabecera fija compartida en toda la web */}
      <Header />

      {/* 2. Contenedor principal: aquí se sustituye por Home, Servicios, Tienda o Auth */}
      <main>
        <Outlet />
      </main>

      {/* 3. Pie de página compartido */}
      <Footer />
    </>
  );
};

export default MainLayout;
