const messages = {
  "Email and password are required": "Todos los campos son obligatorios.",
  "Invalid email": "El email no es válido.",
  "Password must be at least 6 characters": "La contraseña debe tener al menos 6 caracteres.",
  "User not found": "No existe un usuario con ese email.",
  "Invalid password": "La contraseña es incorrecta.",
  "User already exists": "Ya existe un usuario registrado con ese email.",
  "Server error": "Error en el servidor. Inténtalo nuevamente.",
};

export const translateAuthError = (error) =>
  messages[error] ?? "No se pudo completar la operación.";

export const CONNECTION_ERROR =
  "No pudimos conectar con el servidor. Verifica que el backend esté levantado en http://localhost:5000";
