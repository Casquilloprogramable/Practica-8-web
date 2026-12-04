# Práctica 8 - Arquitectura MVC y autenticación con JWT

## Cómo ejecutar

```bash
npm install
npm start
```

El servidor corre en http://localhost:3000

## Estructura del proyecto

- `models/`: modelos de Producto y Usuario.
- `controllers/`: controladores de productos y autenticación.
- `routes/`: rutas de productos y autenticación.
- `middlewares/`: middleware de autenticación JWT.

## Endpoints

| Método | Ruta | Acceso |
|--------|------|--------|
| POST | `/auth/registro` | Público |
| POST | `/auth/login` | Público |
| GET | `/productos` | Público |
| GET | `/productos/:id` | Público |
| POST | `/productos` | Autenticado |
| PUT | `/productos/:id` | Autenticado |
| DELETE | `/productos/:id` | Autenticado |

## Autenticación

- Registro de usuarios con contraseñas encriptadas mediante bcryptjs.
- Inicio de sesión mediante correo y contraseña.
- Generación de tokens JWT con expiración de 1 hora.
- Protección de las operaciones de creación, actualización y eliminación de productos mediante autenticación JWT.

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- bcryptjs
- jsonwebtoken
- dotenv
