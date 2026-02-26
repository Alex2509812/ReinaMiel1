const express = require('express');
const cors = require('cors');
const path = require('path');
const axios = require('axios');
const productosRouter = require('../backend/routers/Productos'); // Ajusta la ruta si es necesario
const usuariosRouter = require('../backend/routers/Usuarios');

const app = express();

app.use(cors());
app.use(express.json());

// Rutas de la API
app.use('/api/auth', usuariosRouter);
app.use('/api/productos', productosRouter);

// Manejo de Formspree
app.post('/api/auth/contacto', async (req, res) => {
    const { nombre, email, asunto, mensaje } = req.body;
    try {
        await axios.post('https://formspree.io/f/xaqdezbn', { nombre, email, asunto, mensaje });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// IMPORTANTE: Exportar la app para Vercel
module.exports = app;