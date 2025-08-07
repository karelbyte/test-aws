# Express Hola Mundo con Redis

Un proyecto simple en Express.js que expone un endpoint "Hola Mundo" en el puerto 6060 y se conecta a Redis usando variables de entorno.

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Configura las variables de entorno:
   - Copia el archivo `env.example` a `.env`
   - Modifica las variables según tu configuración de Redis:

## Ejecución

### Modo desarrollo (con nodemon para auto-reload)
```bash
npm run dev
```

### Modo producción
```bash
npm start
```

## Variables de entorno

```bash
# Configuración de Redis (con TLS)
REDIS_URL=rediss://localhost:6379

# Puerto del servidor Express
PORT=6060
```

### Notas sobre TLS:
- `rediss://` indica conexión segura con TLS
- Para desarrollo local, `rejectUnauthorized: false` permite certificados autofirmados
- En producción, usa certificados válidos y establece `rejectUnauthorized: true`
- La configuración se ajusta automáticamente según `NODE_ENV`:
  - `NODE_ENV=development` → `rejectUnauthorized: false`
  - `NODE_ENV=production` → `rejectUnauthorized: true`

## Endpoints disponibles

- **GET /** - Devuelve un mensaje de "Hola Mundo" con timestamp
- **GET /health** - Health check del servidor
- **GET /redis-status** - Estado de la conexión a Redis

## URLs de acceso

- http://localhost:6060 - Página principal
- http://localhost:6060/health - Health check
- http://localhost:6060/redis-status - Estado de Redis

## Estructura del proyecto

```
test-aws/
├── app.js          # Archivo principal de la aplicación
├── package.json    # Configuración del proyecto y dependencias
├── env.example     # Ejemplo de variables de entorno
└── README.md       # Este archivo
```
