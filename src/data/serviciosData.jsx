/**
 * ==============================================================================
 * ARCHIVO DE DATOS: serviciosData.jsx
 * ==============================================================================
 * ¿QUÉ HACE ESTE ARCHIVO?
 * Centraliza la información estática del catálogo de servicios del salón.
 * Exporta un array de objetos (`SERVICIOS_DATA`) donde cada elemento contiene
 * un identificador único, un icono de React, el título, la descripción y el precio base.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - 'react-icons/*': Importa iconos vectoriales específicos para cada tipo de servicio
 *   (PiScissors, HiOutlineSparkles, HiOutlinePaintBrush, GiComb, GiRazor, LuCrown).
 * - Es importado y consumido por: 'src/pages/Servicios/Servicios.jsx'.
 * ==============================================================================
 */

import { PiScissors } from 'react-icons/pi';
import { HiOutlineSparkles, HiOutlinePaintBrush } from 'react-icons/hi2';
import { GiComb, GiRazor } from 'react-icons/gi';
import { LuCrown } from 'react-icons/lu';

export const SERVICIOS_DATA = [
  {
    id: 'corte',
    icon: <PiScissors />,
    title: 'Corte',
    description: 'Cortes personalizados que realzan tu estilo y se adaptan a la forma de tu rostro.',
    precio: 'Desde 25€',
  },
  {
    id: 'coloracion',
    icon: <HiOutlinePaintBrush />,
    title: 'Coloración',
    description: 'Tintes, mechas, balayage y técnicas de color a medida con productos premium.',
    precio: 'Desde 45€',
  },
  {
    id: 'tratamientos',
    icon: <HiOutlineSparkles />,
    title: 'Tratamientos',
    description: 'Hidratación profunda, keratina, botox capilar y reconstrucción del cabello.',
    precio: 'Desde 35€',
  },
  {
    id: 'peinados',
    icon: <GiComb />,
    title: 'Peinados',
    description: 'Peinados para eventos, recogidos elegantes y ondas naturales perfectas.',
    precio: 'Desde 30€',
  },
  {
    id: 'barberia',
    icon: <GiRazor />,
    title: 'Barbería',
    description: 'Corte clásico, degradado, arreglo de barba y afeitado tradicional con navaja.',
    precio: 'Desde 15€',
  },
  {
    id: 'novias',
    icon: <LuCrown />,
    title: 'Novias',
    description: 'Pack completo para tu día especial: prueba previa, peinado, maquillaje y acompañamiento.',
    precio: 'Desde 150€',
  },
];
