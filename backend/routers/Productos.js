const express = require('express');
const router = express.Router();
// CORRECCIÓN: Ruta actualizada a la nueva ubicación del archivo de configuración
const supabase = require('../config/db'); 

// Obtener todos los productos
router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('productos')
            .select('*')
            .order('id', { ascending: true });
        
        if (error) throw error;
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Crear producto
router.post('/', async (req, res) => {
    // CORRECCIÓN: Asegúrate que estos nombres coincidan EXACTO con las columnas de tu foto
    const { nombre, description, precio, imagen_url } = req.body; 
    try {
        const { error } = await supabase
            .from('productos')
            .insert([{ nombre, description, precio, imagen_url }]); // Quitamos categoría si no está en tu tabla
            
        if (error) throw error;
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Actualizar producto
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, description, precio, imagen_url } = req.body;
    try {
        const { error } = await supabase
            .from('productos')
            .update({ nombre, description, precio, imagen_url })
            .eq('id', id);
            
        if (error) throw error;
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Eliminar producto
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const { error } = await supabase
            .from('productos')
            .delete()
            .eq('id', id);
            
        if (error) throw error;
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;