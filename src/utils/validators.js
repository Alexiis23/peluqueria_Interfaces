export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validateLoginForm = ({ email, password }) => {
  const errors = {};

  if (!email?.trim()) {
    errors.email = 'El email es obligatorio';
  } else if (!validateEmail(email)) {
    errors.email = 'Introduce un email válido';
  }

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

export const validateRegisterForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};

  if (!name?.trim()) {
    errors.name = 'El nombre es obligatorio';
  } else if (name.trim().length < 2) {
    errors.name = 'Mínimo 2 caracteres';
  }

  if (!email?.trim()) {
    errors.email = 'El email es obligatorio';
  } else if (!validateEmail(email)) {
    errors.email = 'Introduce un email válido';
  }

  if (!password) {
    errors.password = 'La contraseña es obligatoria';
  } else if (password.length < 6) {
    errors.password = 'Mínimo 6 caracteres';
  }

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

