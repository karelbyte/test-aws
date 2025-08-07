const express = require('express');
const app = express();
const PORT = 6060;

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

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor Express iniciado en el puerto ${PORT}`);
  console.log(`📱 Accede a http://localhost:${PORT} para ver el Hola Mundo`);
  console.log(`🔍 Health check disponible en http://localhost:${PORT}/health`);
});
