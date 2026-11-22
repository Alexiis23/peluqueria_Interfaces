/**
 * ==============================================================================
 * ARCHIVO DE DATOS: productosData.js
 * ==============================================================================
 * ¿QUÉ HACE ESTE ARCHIVO?
 * Centraliza la base de datos estática de productos cosméticos para la tienda.
 * Exporta un array de objetos (`PRODUCTOS_DATA`) donde cada artículo cuenta con
 * su identificador único, nombre, descripción, etiqueta destacada, disponibilidad en stock,
 * precio formateado, categoría y tipo de envase visual para el mockup.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - Es importado y consumido por: 'src/pages/Tienda/Tienda.jsx' para renderizar el catálogo.
 * ==============================================================================
 */

export const PRODUCTOS_DATA = [
  {
    id: 'truss-miracle-mask',
    name: 'TRUSS MIRACLE MASK',
    description: 'Tratamiento intensivo de recuperación capilar para cabellos dañados o procesados.',
    badge: 'BESTSELLER',
    inStock: true,
    price: '44.00€',
    category: 'Mascarilla',
    type: 'jar',
  },
  {
    id: 'truss-net-mask',
    name: 'TRUSS NET MASK...',
    description: 'Mascarilla efecto telaraña inteligente que sella la cutícula y aporta brillo extremo.',
    badge: 'EXCLUSIVO',
    inStock: true,
    price: '42.00€',
    category: 'Mascarilla',
    type: 'jar-tall',
  },
  {
    id: 'truss-night-spa-serum',
    name: 'TRUSS NIGHT SPA SERUM',
    description: 'Tratamiento nocturno a base de cera natural con absorción profunda mientras duermes.',
    badge: 'TOP VENTAS',
    inStock: true,
    price: '38.00€',
    category: 'Serum',
    type: 'pump-bottle',
  },
  {
    id: 'truss-ultra-hydration',
    name: 'TRUSS ULTRA HYDRATION...',
    description: 'Acondicionador reparador profundo y champú hidratante para nutrición diaria.',
    badge: 'NUEVO',
    inStock: true,
    price: '31.00€',
    category: 'Dúo Cuidado',
    type: 'duo-bottles',
  },
];
