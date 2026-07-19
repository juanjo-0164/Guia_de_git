const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensaje: "Backend con Node.js y Express funcionando correctamente"
  });
});

app.get("/saludo", (req, res) => {
  res.json({
    mensaje: "Bienvenido al backend con Node.js y Express - version rama feature-saludo"
  });
});

app.get("/estado", (req, res) => {
  res.json({
    estado: "activo",
    fecha: new Date()
  });
});

app.get("/version", (req, res) => {
  res.json({
    proyecto: "guia1-backend-node-express",
    version: "1.0.0"
  });
}); 

app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada"
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});