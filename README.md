# Pizzería Mamma Mia!

Aplicación web de una pizzería hecha con React, Vite, React Router y Bootstrap.

## Cómo ejecutarla

Se necesitan dos terminales.

Backend (puerto 5000):

```bash
cd backend
npm install
npm start
```

Frontend:

```bash
npm install
npm run dev
```

## Rutas

| Ruta | Página |
|---|---|
| `/` | Home |
| `/pizza/:id` | Detalle de una pizza |
| `/cart` | Carrito |
| `/login` | Iniciar sesión |
| `/register` | Registro |
| `/profile` | Perfil (requiere sesión) |
| `/404` | Página no encontrada |

## Notas

- Las imágenes de las pizzas están en `backend/public/images` y sus URLs en `backend/db/pizzas.json`.
- El inicio de sesión es simulado. Para usar el backend, cambiar `USE_BACKEND_AUTH` a `true` en `src/utils/api.js` (usuario de prueba: `test@test.com` / `123123`).
