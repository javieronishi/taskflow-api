# 📋 TaskFlow API

**¿Quieres construir la API desde una carpeta vacía?** Sigue la [guía paso a paso](GUIA-PASO-A-PASO.md). Cada capítulo añade una parte del backend y te muestra cómo comprobarla.

API REST para gestión de tareas construida con **Express 5** y **PostgreSQL**. Permite a los usuarios registrarse, autenticarse y administrar sus tareas personales con operaciones CRUD completas.

> **💡 Nota:** Este proyecto tiene fines **estrictamente didácticos**. Fue creado como un ejemplo educativo paso a paso para explicar y aprender cómo construir una API moderna y estructurada con Node.js, Express 5, Sequelize y PostgreSQL siguiendo buenas prácticas (arquitectura en capas, middlewares, manejo de errores, etc.).

## 📑 Tabla de Contenidos

- [📋 TaskFlow API](#-taskflow-api)
  - [📑 Tabla de Contenidos](#-tabla-de-contenidos)
  - [🏗 Arquitectura](#-arquitectura)
    - [Cómo seguir una petición](#cómo-seguir-una-petición)
    - [Diagrama de Arquitectura](#diagrama-de-arquitectura)
  - [🛠 Tecnologías](#-tecnologías)
  - [📁 Estructura del Proyecto](#-estructura-del-proyecto)
  - [📌 Requisitos Previos](#-requisitos-previos)
  - [🚀 Instalación](#-instalación)
  - [🔐 Variables de Entorno](#-variables-de-entorno)
  - [📜 Scripts Disponibles](#-scripts-disponibles)
  - [📡 Endpoints de la API](#-endpoints-de-la-api)
    - [Autenticación (`/auth`)](#autenticación-auth)
    - [Tareas (`/tasks`)](#tareas-tasks)
    - [Otros](#otros)
    - [Validaciones y respuestas](#validaciones-y-respuestas)
    - [Ejemplos de uso](#ejemplos-de-uso)
  - [📖 Documentación Swagger](#-documentación-swagger)
  - [🗄 Modelos de Datos](#-modelos-de-datos)
    - [User](#user)
    - [Task](#task)
    - [Relaciones](#relaciones)
  - [👤 Autor](#-autor)

## 🏗 Arquitectura

El proyecto sigue una **arquitectura en capas** (Layered Architecture), separando responsabilidades en capas bien definidas:

```
Request → Routes → Middlewares → Controllers → Services → Repositories → Database
```

| Capa             | Responsabilidad                                                                |
| ---------------- | ------------------------------------------------------------------------------ |
| **Routes**       | Define los endpoints y asocia middlewares y controladores                      |
| **Middlewares**  | Autenticación (JWT), validación de datos y manejo global de errores            |
| **Controllers**  | Recibe las peticiones HTTP, delega la lógica al servicio y devuelve respuestas |
| **DTO**          | Seleccionan los campos que entran y salen de la aplicación                     |
| **Services**     | Contiene la lógica de negocio                                                  |
| **Repositories** | Capa de acceso a datos, interactúa directamente con los modelos de Sequelize   |
| **Entities**     | Definición de los modelos ORM (Sequelize) y sus asociaciones                   |

### Importaciones y nombres

Las rutas, los controladores y los servicios importan por nombre las funciones que usan. El sufijo `Handler` identifica al controlador HTTP. Por ejemplo, al editar una tarea, `updateTaskHandler` llama al servicio `updateTask`. El servicio comprueba la propiedad con `getTask` y pasa la instancia autorizada a `updateTaskInstance` en el repositorio.

### Cómo seguir una petición

Para entender el proyecto, sigue una edición de tarea de principio a fin. El cliente envía `PUT /tasks/:id` con su token y el cuerpo `{"title":"Preparar la clase"}`.

1. [La ruta](src/routes/task.routes.js) ejecuta los middlewares en orden. Primero se verifica el JWT. Después se validan el UUID y los campos del cuerpo.
2. [El controlador](src/controllers/task.controller.js) obtiene el identificador de la tarea de `req.params.id` y el del propietario de `req.user.id`. El cliente no elige al propietario.
3. [El DTO de entrada](src/dto/update-task.dto.js) selecciona los campos editables. Como no se envió `description`, se conserva el valor anterior. Un DTO es un objeto que define qué datos pasan de una capa a otra.
4. [El servicio](src/services/task.service.js) solicita la tarea al [repositorio](src/repositories/task.repository.js). La consulta exige que coincidan tanto `id` como `userId`. Si no hay coincidencia, el servicio lanza un `AppError` con código 404.
5. Si la tarea existe, Sequelize guarda los cambios. [El DTO de salida](src/dto/task-response.dto.js) selecciona los campos públicos y el controlador responde con un 200.

**Ejercicio.** Envía la misma petición con `{}`. Recibirás un 400 antes de llegar al controlador. Después, usa un título válido y el token de otra cuenta. Recibirás un 404 porque la búsqueda está limitada al propietario.

### Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                      Cliente                        │
└─────────────────┬───────────────────────────────────┘
                  │ HTTP Request
                  ▼
┌─────────────────────────────────────────────────────┐
│                   Express App                       │
│  ┌───────────┐  ┌────────┐  ┌────────────────────┐  │
│  │   CORS    │  │ Helmet │  │   Swagger UI       │  │
│  └───────────┘  └────────┘  └────────────────────┘  │
└─────────────────┬───────────────────────────────────┘
                  ▼
┌─────────────────────────────────────────────────────┐
│                     Routes                          │
│         /auth (register, login, me)                 │
│         /tasks (CRUD + complete)                    │
└─────────────────┬───────────────────────────────────┘
                  ▼
┌─────────────────────────────────────────────────────┐
│                   Middlewares                        │
│  ┌──────────────┐ ┌────────────┐ ┌───────────────┐  │
│  │ Autenticación│ │ Validación │ │ Manejo Errores│  │
│  │    (JWT)     │ │  (express- │ │   (global)    │  │
│  │              │ │  validator)│ │               │  │
│  └──────────────┘ └────────────┘ └───────────────┘  │
└─────────────────┬───────────────────────────────────┘
                  ▼
┌─────────────────────────────────────────────────────┐
│                  Controllers                        │
│       auth.controller  │  task.controller            │
└─────────────────┬───────────────────────────────────┘
                  ▼
┌─────────────────────────────────────────────────────┐
│                    Services                         │
│        auth.service   │   task.service               │
└─────────────────┬───────────────────────────────────┘
                  ▼
┌─────────────────────────────────────────────────────┐
│                  Repositories                       │
│       user.repository  │  task.repository            │
└─────────────────┬───────────────────────────────────┘
                  ▼
┌─────────────────────────────────────────────────────┐
│              Sequelize ORM (Entities)               │
│          User  ──── 1:N ────  Task                  │
└─────────────────┬───────────────────────────────────┘
                  ▼
┌─────────────────────────────────────────────────────┐
│                   PostgreSQL                        │
└─────────────────────────────────────────────────────┘
```

## 🛠 Tecnologías

| Tecnología            | Versión | Descripción                             |
| --------------------- | ------- | --------------------------------------- |
| **Node.js**           | 24.x    | Entorno de ejecución JavaScript         |
| **Express**           | 5.x     | Framework web minimalista               |
| **PostgreSQL**        | -       | Base de datos relacional                |
| **Sequelize**         | 6.x     | ORM para Node.js                        |
| **JSON Web Tokens**   | 9.x     | Autenticación basada en tokens          |
| **bcrypt**            | 6.x     | Hashing de contraseñas                  |
| **express-validator** | 7.x     | Validación y sanitización de datos      |
| **Swagger/OpenAPI**   | 3.0     | Documentación interactiva de la API     |
| **Pino**              | 10.x    | Logger de alto rendimiento              |
| **Helmet**            | 9.x     | Headers de seguridad HTTP               |
| **CORS**              | 2.x     | Manejo de Cross-Origin Resource Sharing |
| **dotenv**            | 18.x    | Gestión de variables de entorno         |
| **ESLint**            | 10.x    | Linter para JavaScript                  |
| **Prettier**          | 3.x     | Formateo de código                      |

## 📁 Estructura del Proyecto

```
src/
├── app.js                          # Configuración de Express (middlewares globales)
├── server.js                       # Punto de entrada, conexión a DB e inicio del servidor
│
├── config/
│   ├── env.js                      # Variables de entorno centralizadas
│   ├── jwt.js                      # Generación de tokens JWT
│   ├── logger.js                   # Configuración de Pino logger
│   └── swagger.js                  # Configuración de Swagger/OpenAPI
│
├── controllers/
│   ├── auth.controller.js          # Controlador de autenticación
│   └── task.controller.js          # Controlador de tareas
│
├── database/
│   └── sequelize.js                # Instancia y conexión de Sequelize
│
├── docs/
│   ├── openapi.yaml                # Esquemas, parámetros y respuestas compartidos
│   ├── auth.yaml                   # Registro, inicio de sesión y perfil
│   ├── tasks.yaml                  # Operaciones sobre tareas
│   └── general.yaml                # Bienvenida y estado del servidor
│
├── dto/
│   ├── create-user.dto.js          # Entrada de registro
│   ├── user-response.dto.js        # Perfil público
│   ├── create-task.dto.js          # Entrada de creación
│   ├── update-task.dto.js          # Cambios permitidos
│   └── task-response.dto.js        # Representación pública de una tarea
│
├── entities/
│   ├── index.js                    # Barrel de entidades y asociaciones
│   ├── associations.js             # Relaciones entre modelos
│   ├── user.entity.js              # Modelo User
│   └── task.entity.js              # Modelo Task
│
├── middlewares/
│   ├── auth.middleware.js          # Middleware de autenticación JWT
│   ├── error.middleware.js         # Manejo global de errores
│   └── validation.middleware.js    # Middleware de validación con express-validator
│
├── repositories/
│   ├── user.repository.js          # Acceso a datos de usuarios
│   └── task.repository.js          # Acceso a datos de tareas
│
├── routes/
│   ├── index.routes.js             # Router principal (health check, subrutas)
│   ├── auth.routes.js              # Rutas de autenticación
│   └── task.routes.js              # Rutas de tareas
│
├── services/
│   ├── auth.service.js             # Lógica de negocio de autenticación
│   └── task.service.js             # Lógica de negocio de tareas
│
├── utils/
│   ├── AppError.js                 # Errores de negocio
│   └── response.js                 # Helper para respuestas estandarizadas
│
└── validators/
    ├── auth.validator.js           # Reglas de validación para auth
    ├── task.validator.js           # Reglas de validación para tareas
    └── common.validator.js         # Validadores reutilizables (UUID)
```

## 📌 Requisitos Previos

- **Node.js** 24.x
- **PostgreSQL** instalado y ejecutándose
- **npm** 11.x

## 🚀 Instalación

1. **Clonar el repositorio:**

   ```bash
   git clone https://github.com/javieronishi/taskflow-api.git
   cd taskflow-api
   ```

2. **Instalar dependencias:**

   ```bash
   npm ci
   ```

3. **Configurar variables de entorno:**

   ```bash
   cp .env.example .env
   ```

   Completa las credenciales de PostgreSQL y usa `DB_NAME=taskflow_db` si sigues el ejemplo. Sustituye `change_this_secret` por una clave propia. Puedes generarla con el siguiente comando.

   ```bash
   node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
   ```

4. **Crear la base de datos en PostgreSQL:**

   ```sql
   CREATE DATABASE taskflow_db;
   ```

5. **Iniciar el servidor en modo desarrollo:**

   ```bash
   npm run dev
   ```

   El servidor se ejecutará en `http://localhost:3000` y los modelos se sincronizarán automáticamente con la base de datos.

## 🔐 Variables de Entorno

Crear un archivo `.env` en la raíz del proyecto basándose en `.env.example`:

| Variable         | Descripción                          | Valor de ejemplo     |
| ---------------- | ------------------------------------ | -------------------- |
| `PORT`           | Puerto del servidor                  | `3000`               |
| `NODE_ENV`       | Entorno de ejecución                 | `development`        |
| `DB_HOST`        | Host de la base de datos             | `localhost`          |
| `DB_PORT`        | Puerto de la base de datos           | `5432`               |
| `DB_NAME`        | Nombre de la base de datos           | -                    |
| `DB_USER`        | Usuario de la base de datos          | -                    |
| `DB_PASSWORD`    | Contraseña de la base de datos       | -                    |
| `JWT_SECRET`     | Clave secreta para firmar tokens JWT | `change_this_secret` |
| `JWT_EXPIRES_IN` | Tiempo de expiración del token       | `1d`                 |
| `LOG_LEVEL`      | Nivel de logging (Pino)              | `info`               |

## 📜 Scripts Disponibles

| Script     | Comando            | Descripción                                      |
| ---------- | ------------------ | ------------------------------------------------ |
| `dev`      | `npm run dev`      | Inicia el servidor con hot-reload (`--watch`)    |
| `start`    | `npm start`        | Inicia el servidor con el entorno configurado    |
| `lint`     | `npm run lint`     | Ejecuta ESLint sobre el código fuente            |
| `lint:fix` | `npm run lint:fix` | Ejecuta ESLint y corrige errores automáticamente |
| `format`   | `npm run format`   | Formatea el código con Prettier                  |

En producción, instala con `npm ci --omit=dev` e inicia con `NODE_ENV=production npm start` en Bash o Zsh. El transporte `pino-pretty` solo se instala para desarrollo.

## 📡 Endpoints de la API

### Autenticación (`/auth`)

| Método | Ruta             | Descripción                | Autenticación |
| ------ | ---------------- | -------------------------- | ------------- |
| `POST` | `/auth/register` | Registrar un nuevo usuario | ❌ No         |
| `POST` | `/auth/login`    | Iniciar sesión             | ❌ No         |
| `GET`  | `/auth/me`       | Consultar el perfil actual | ✅ Bearer JWT |

### Tareas (`/tasks`)

| Método   | Ruta                  | Descripción                    | Autenticación |
| -------- | --------------------- | ------------------------------ | ------------- |
| `GET`    | `/tasks`              | Listar tareas por página       | ✅ Bearer JWT |
| `POST`   | `/tasks`              | Crear una nueva tarea          | ✅ Bearer JWT |
| `GET`    | `/tasks/:id`          | Obtener una tarea por ID       | ✅ Bearer JWT |
| `PUT`    | `/tasks/:id`          | Actualizar una tarea           | ✅ Bearer JWT |
| `DELETE` | `/tasks/:id`          | Eliminar una tarea             | ✅ Bearer JWT |
| `PATCH`  | `/tasks/:id/complete` | Marcar una tarea como completa | ✅ Bearer JWT |

#### Paginación

`GET /tasks` equivale a `GET /tasks?page=1&limit=10` y devuelve hasta 10 de tus tareas más recientes. Para consultar la segunda página de 10 tareas, usa el token del inicio de sesión.

```bash
curl "http://localhost:3000/tasks?page=2&limit=10" -H "Authorization: Bearer $TOKEN"
```

- `page` admite enteros de 1 a 2147483647. Si solo envías `limit`, se usa la primera página.
- `limit` admite enteros de 1 a 100. Si solo envías `page`, se usan 10 tareas por página.
- Una página sin resultados devuelve `200` con `data: []`. Los valores inválidos o repetidos devuelven `400`.

La respuesta siempre incluye `pagination`, incluso al pedir `GET /tasks` sin parámetros. Con 23 tareas recibirás `page: 1`, `limit: 10`, `total: 23`, `totalPages: 3` y `nextPage: 2`. Para el botón **Siguiente**, conserva el límite y usa la página que devuelve la API.

```js
function siguienteUrl({ pagination }) {
  const { nextPage, limit } = pagination;
  if (nextPage === null) return null;
  return `/tasks?page=${nextPage}&limit=${limit}`;
}
```

Si la función devuelve `null`, desactiva el botón. En caso contrario, pide esa URL con el mismo token y actualiza la lista con el nuevo `data`.

### Otros

| Método | Ruta      | Descripción               |
| ------ | --------- | ------------------------- |
| `GET`  | `/`       | Mensaje de bienvenida     |
| `GET`  | `/health` | Health check del servidor |

### Validaciones y respuestas

Envía los cuerpos en JSON. Los campos de registro y edición son cadenas de texto. Los espacios al inicio y al final se eliminan salvo en la contraseña.

| Campo         | Regla                                                           |
| ------------- | --------------------------------------------------------------- |
| `name`        | Entre 1 y 100 caracteres                                        |
| `email`       | Correo válido de hasta 255 caracteres. Se guarda en minúsculas  |
| `password`    | Al registrarse, al menos 6 caracteres y hasta 72 bytes en UTF-8 |
| `title`       | Entre 1 y 255 caracteres. Obligatorio al crear                  |
| `description` | Opcional, hasta 2000 caracteres. Usa `""` para vaciarla         |

Para mantener la compatibilidad, `PUT /tasks/:id` admite una edición parcial. Debes enviar al menos `title` o `description`. Para completar la tarea usa `PATCH /tasks/:id/complete`.

Las rutas de autenticación y tareas devuelven `success`, `message` y `data` cuando tienen éxito. Al eliminar una tarea, `data` vale `null`. Este es un ejemplo de creación con código 201.

```json
{
  "success": true,
  "message": "Tarea creada",
  "data": {
    "id": "e9420fcf-7b97-4cfa-a979-736f33a12c9c",
    "title": "Preparar la clase",
    "description": null,
    "completed": false
  }
}
```

Un error de validación incluye el campo y el motivo. El valor recibido se omite para evitar devolver datos sensibles.

```json
{
  "success": false,
  "message": "Error de validación",
  "errors": [
    { "field": "body", "message": "Debes enviar el título o la descripción" }
  ]
}
```

| Código | Significado en esta API                                      |
| ------ | ------------------------------------------------------------ |
| 400    | Datos inválidos o JSON mal formado                           |
| 401    | Credenciales incorrectas o token ausente, vencido o inválido |
| 404    | Ruta inexistente o recurso no disponible para el usuario     |
| 409    | Correo ya registrado                                         |
| 413    | El cuerpo supera el tamaño admitido por Express              |
| 415    | Codificación no admitida                                     |
| 500    | Error interno sin detalles técnicos en la respuesta          |

### Ejemplos de uso

**Registrar usuario:**

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Javier",
    "email": "javier@example.com",
    "password": "123456"
  }'
```

**Iniciar sesión:**

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "javier@example.com",
    "password": "123456"
  }'
```

Copia el valor de `data.token` de la respuesta anterior. Sustituye `<tu_token_jwt>` en los siguientes ejemplos.

**Consultar el perfil**

```bash
curl http://localhost:3000/auth/me -H "Authorization: Bearer <tu_token_jwt>"
```

**Crear tarea (autenticado):**

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <tu_token_jwt>" \
  -d '{
    "title": "Mi primera tarea",
    "description": "Descripción de la tarea"
  }'
```

## 📖 Documentación Swagger

La documentación interactiva de la API está disponible en:

```
http://localhost:3000/api-docs
```

Al iniciar la API, [swagger.js](src/config/swagger.js) usa **swagger-jsdoc** para reunir los archivos YAML de [src/docs](src/docs). Express registra las rutas en JavaScript y Swagger las describe en YAML. Al añadir o cambiar una ruta, actualiza también su documentación y reinicia el servidor para ver los cambios.

[openapi.yaml](src/docs/openapi.yaml) define los componentes compartidos. Por ejemplo, [auth.yaml](src/docs/auth.yaml) usa `$ref: '#/components/schemas/UserResponse'` para reutilizar la misma estructura de respuesta en el registro y en la consulta del perfil.

Las operaciones de tareas están en [tasks.yaml](src/docs/tasks.yaml) y las rutas de bienvenida y estado en [general.yaml](src/docs/general.yaml). Para los parámetros de ruta, Express escribe `/tasks/:id` y OpenAPI usa `/tasks/{id}`.

Swagger UI usa el mismo servidor y puerto desde los que abriste la página. Para probar las rutas protegidas, inicia sesión y pega solo el valor de `data.token` en **Authorize**.

## 🗄 Modelos de Datos

### User

| Campo        | Tipo          | Restricciones                |
| ------------ | ------------- | ---------------------------- |
| `id`         | `UUID (v4)`   | PK, auto-generado            |
| `name`       | `STRING(100)` | Requerido                    |
| `email`      | `STRING(255)` | Requerido, único             |
| `password`   | `STRING`      | Requerido, hasheado (bcrypt) |
| `created_at` | `TIMESTAMP`   | Auto-generado                |
| `updated_at` | `TIMESTAMP`   | Auto-generado                |

### Task

| Campo         | Tipo          | Restricciones              |
| ------------- | ------------- | -------------------------- |
| `id`          | `UUID (v4)`   | PK, auto-generado          |
| `title`       | `STRING(255)` | Requerido                  |
| `description` | `TEXT`        | Opcional                   |
| `completed`   | `BOOLEAN`     | Por defecto: `false`       |
| `user_id`     | `UUID`        | FK → `users.id`, requerido |
| `created_at`  | `TIMESTAMP`   | Auto-generado              |
| `updated_at`  | `TIMESTAMP`   | Auto-generado              |

### Relaciones

- Un **User** tiene muchas **Tasks** (1:N)
- Una **Task** pertenece a un **User**

## 👤 Autor

**Javier Onishi Sadud**
