require('dotenv').config();
const express = require('express');
const redis = require('redis');
const app = express();

// Configuración desde variables de entorno
const REDIS_URL = process.env.REDIS_URL || 'rediss://localhost:6379';
const PORT = process.env.PORT || 6060;

// Crear cliente Redis usando URL con TLS
const redisClient = redis.createClient({
  url: REDIS_URL,
  socket: {
    tls: true,
    rejectUnauthorized: true
  }
});

// Función para conectar a Redis
async function conectarRedis() {
  try {
    await redisClient.connect();
    console.log('✅ Conexión a Redis establecida correctamente');
    console.log(`📍 Redis conectado en: ${REDIS_URL}`);
    return true;
  } catch (error) {
    console.error('❌ Error al conectar con Redis:', error.message);
    return false;
  }
}

// Middleware para parsear JSON
app.use(express.json());

// Ruta principal que devuelve "Hola Mundo"
app.get('/', (req, res) => {
  res.json({
    mensaje: '¡Hola Mundo!',
    timestamp: new Date().toISOString(),
    puerto: PORT
  });
});

// Ruta adicional para verificar que el servidor está funcionando
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    mensaje: 'Servidor funcionando correctamente'
  });
});

// Ruta para verificar el estado de Redis
app.get('/redis-status', async (req, res) => {
  try {
    const ping = await redisClient.ping();
    res.json({
      status: 'OK',
      mensaje: 'Redis conectado correctamente con TLS',
      ping: ping,
      configuracion: {
        url: REDIS_URL,
        tls: true,
        entorno: process.env.NODE_ENV || 'development'
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      mensaje: 'Error al conectar con Redis',
      error: error.message
    });
  }
});

// Función para iniciar el servidor
async function iniciarServidor() {
  // Intentar conectar a Redis
  const redisConectado = await conectarRedis();
  
  // Iniciar el servidor Express
  app.listen(PORT, () => {
    console.log(`🚀 Servidor Express iniciado en el puerto ${PORT}`);
    console.log(`📱 Accede a http://localhost:${PORT} para ver el Hola Mundo`);
    console.log(`🔍 Health check disponible en http://localhost:${PORT}/health`);
    console.log(`🔴 Redis status disponible en http://localhost:${PORT}/redis-status`);
    
    if (redisConectado) {
      console.log('🎉 Aplicación lista con Redis conectado');
    } else {
      console.log('⚠️  Aplicación iniciada sin conexión a Redis');
    }
  });
}

// Iniciar la aplicación
iniciarServidor();
