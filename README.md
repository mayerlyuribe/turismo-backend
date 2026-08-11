# GuíaSanGil API

API REST para turismo de aventura en San Gil, Santander. Node.js · Express · MongoDB · JWT · bcryptjs · Gemini AI.

## Instalación

```bash
npm install
npm run dev
```
## ola
## Variables de entorno

```
MONGODB_URI=
JWT_SECRET=
JWT_EXPIRES_IN=4h
BCRYPT_SALT_ROUNDS=10
GEMINI_API_KEY=
PORT=3000
```

## Endpoints

### Auth

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/auth/register | Registro de turista |
| POST | /api/auth/login | Login — devuelve JWT |

**POST /api/auth/register**
```json
// Request
{
  "nombre": "Juan Pérez",
  "correo": "juan@email.com",
  "password": "Abc123"
}
// Response 201
{
  "success": true,
  "token": "eyJ...",
  "data": { "_id": "...", "nombre": "Juan Pérez", "correo": "juan@email.com" }
}
```

**POST /api/auth/login**
```json
// Request
{ "correo": "juan@email.com", "password": "Abc123" }
// Response 200
{ "success": true, "token": "eyJ...", "data": { ... } }
```

---

### Users (requieren x-token)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/users/perfil | Ver perfil del usuario |
| PATCH | /api/users/perfil | Editar intereses y presupuesto |

**PATCH /api/users/perfil**
```json
// Request
{ "intereses": ["aventura", "naturaleza"], "presupuesto": "medio" }
// Response 200
{ "success": true, "data": { ... } }
```

---

### Planes (requieren x-token)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/planes | Listar mis planes |
| POST | /api/planes | Crear plan con IA |
| DELETE | /api/planes/:id | Eliminar un plan |

**POST /api/planes**
```json
// Request
{
  "consulta": "quiero algo de adrenalina y tengo medio día",
  "tipoActividad": "aventura",
  "presupuesto": "menos de 100mil pesos",
  "tiempoDisponible": "medio día",
  "nivelAdrenalina": "alto"
}
// Response 201
{
  "success": true,
  "data": {
    "_id": "...",
    "consulta": "quiero algo de adrenalina y tengo medio día",
    "respuesta": "¡Perfecto! Para una experiencia de alto octanaje en medio día...",
    "parametros": { ... },
    "user": "...",
    "createdAt": "..."
  }
}
```

**GET /api/planes**
```json
// Response 200
{
  "success": true,
  "count": 2,
  "data": [ { ... }, { ... } ]
}
```

**DELETE /api/planes/:id**
```json
// Response 200
{ "success": true, "message": "Plan eliminado correctamente" }
```

## Notas de seguridad
- Todas las contraseñas se hashean con bcryptjs antes de guardarse
- El token va en el header `x-token` en todas las rutas protegidas
- Nunca se expone el campo password en ninguna respuesta