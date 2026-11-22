/**
 * ==============================================================================
 * ARCHIVO: main.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTE ARCHIVO?
 * Es el punto de entrada raíz de la aplicación React. Se encarga de montar y
 * renderizar toda la estructura de componentes dentro del elemento DOM HTML
 * identificado con el ID 'root' (ubicado en index.html).
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - './styles/main.scss': Importa los estilos globales (reset, tipografía, variables)
 *   que afectarán a toda la web.
 * - './App.jsx': Importa el componente principal de la aplicación, el cual define
 *   las rutas y la lógica de navegación.
 * - 'index.html': Es el archivo base en la raíz del proyecto donde existe el contenedor <div id="root">.
 * ==============================================================================
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/main.scss'; // Estilos globales y reset CSS
import App from './App.jsx';  // Componente raíz de la aplicación

// Montaje de la aplicación React en el DOM dentro del contenedor con id="root"
createRoot(document.getElementById('root')).render(
  // StrictMode ayuda a detectar problemas potenciales durante el desarrollo
  <StrictMode>
    <App />
  </StrictMode>,
);
