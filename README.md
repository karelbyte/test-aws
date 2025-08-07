# Express Hola Mundo

Un proyecto simple en Express.js que expone un endpoint "Hola Mundo" en el puerto 6060.

## Instalación

1. Instala las dependencias:
```bash
npm install
```

## Ejecución

### Modo desarrollo (con nodemon para auto-reload)
```bash
npm run dev
```

### Modo producción
```bash
npm start
```

## Endpoints disponibles

- **GET /** - Devuelve un mensaje de "Hola Mundo" con timestamp
- **GET /health** - Health check del servidor

## URLs de acceso

- http://localhost:6060 - Página principal
- http://localhost:6060/health - Health check

## Estructura del proyecto

```
test-aws/
├── app.js          # Archivo principal de la aplicación
├── package.json    # Configuración del proyecto y dependencias
└── README.md       # Este archivo
```
