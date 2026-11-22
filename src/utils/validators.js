/**
 * ==============================================================================
 * UTILIDAD: validators.js
 * ==============================================================================
 * ¿QUÉ HACE ESTE ARCHIVO?
 * Contiene funciones puras y reutilizables de validación para los formularios
 * de autenticación (Login y Registro). Comprueba formatos mediante expresiones
 * regulares, longitudes mínimas de campos y concordancia de contraseñas, retornando
 * un objeto estructurado con los errores encontrados y un booleano `isValid`.
 *
 * ¿CON QUÉ ARCHIVOS SE CONECTA?
 * - Es importado por:
 *   - 'src/components/Auth/LoginForm.jsx' (utiliza `validateLoginForm`).
 *   - 'src/components/Auth/RegisterForm.jsx' (utiliza `validateRegisterForm`).
 * ==============================================================================
 */

/**
 * Valida si una cadena de texto tiene la estructura estándar de una dirección de correo.
 * @param {string} email - Correo a validar.
 * @returns {boolean} True si el formato es correcto, false en caso contrario.
 */
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Valida los datos introducidos en el formulario de inicio de sesión.
 * @param {Object} params - Datos del login.
 * @param {string} params.email - Correo del usuario.
 * @param {string} params.password - Contraseña del usuario.
 * @returns {{ errors: Object, isValid: boolean }} Objeto con mensajes de error y flag de validez.
 */
export const validateLoginForm = ({ email, password }) => {
  const errors = {};

  // Validación de campo email
  if (!email?.trim()) {
    errors.email = 'El email es obligatorio';
  } else if (!validateEmail(email)) {
    errors.email = 'Introduce un email válido';
  }

  // Validación de campo contraseña
  if (!password) {
    errors.password = 'La contraseña es obligatoria';
  } else if (password.length < 6) {
    errors.password = 'Mínimo 6 caracteres';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
};

/**
 * Valida los datos introducidos en el formulario de registro de cuenta nueva.
 * @param {Object} params - Datos del registro.
 * @param {string} params.name - Nombre completo.
 * @param {string} params.email - Correo electrónico.
 * @param {string} params.password - Contraseña elegida.
 * @param {string} params.confirmPassword - Repetición de la contraseña.
 * @returns {{ errors: Object, isValid: boolean }} Objeto con mensajes de error y flag de validez.
 */
export const validateRegisterForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};

  // Validación de nombre
  if (!name?.trim()) {
    errors.name = 'El nombre es obligatorio';
  } else if (name.trim().length < 2) {
    errors.name = 'Mínimo 2 caracteres';
  }

  // Validación de correo
  if (!email?.trim()) {
    errors.email = 'El email es obligatorio';
  } else if (!validateEmail(email)) {
    errors.email = 'Introduce un email válido';
  }

  // Validación de contraseña
  if (!password) {
    errors.password = 'La contraseña es obligatoria';
  } else if (password.length < 6) {
    errors.password = 'Mínimo 6 caracteres';
  }

  // Comprobación de confirmación de contraseña y coincidencia
  if (!confirmPassword) {
    errors.confirmPassword = 'Confirma tu contraseña';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Las contraseñas no coinciden';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
};
