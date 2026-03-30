import express from 'express';
// ¡Importante incluir la extensión .js!
import itemRoutes from './routes/itemRoutes.js';

const app = express();
const PORT = 3000;

app.use(express.json());

// Usamos las rutas modularizadas
app.use('/api/items', itemRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});