/**
 * ==============================================================================
 * PÁGINA: Home.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTA PÁGINA?
 * Es la vista principal (página de aterrizaje o Landing Page) del sitio web.
 * Sirve como punto de partida para los visitantes, orquestando el banner principal
 * `<Hero />` que contiene la propuesta de valor, llamadas a la acción y estadísticas
 * del salón de belleza.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - '../../components/Hero/Hero': Componente hijo que renderiza el banner visual de bienvenida.
 * - Es importado y renderizado por: 'src/App.jsx' en la ruta raíz ('/').
 * ==============================================================================
 */

import Hero from '../../components/Hero/Hero';

const Home = () => {
  // Renderiza el componente Hero como contenido principal de la página de inicio
  return <Hero />;
};

export default Home;
