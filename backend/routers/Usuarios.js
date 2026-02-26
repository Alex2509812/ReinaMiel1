const express = require('express');
const router = express.Router();
const supabase = require('../database/database');

router.post('/login', async (req, res) => {
    const { email, contraseña } = req.body;
    try {
        const { data, error } = await supabase
            .from('usuarios')
            .select('*')
            .eq('email', email)
            .eq('contraseña', contraseña);

        if (error) throw error;

        if (data.length > 0) {
            res.json({ success: true, user: data[0] });
        } else {
            res.status(401).json({ success: false });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/registro', async (req, res) => {
    const { nombre, email, contraseña } = req.body;
    try {
        const { error } = await supabase
            .from('usuarios')
            .insert([{ nombre, email, contraseña, rol: 'cliente' }]);
            
        if (error) throw error;
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('usuarios')
            .select('id, nombre, email, rol')
            .order('id', { ascending: true });
            
        if (error) throw error;
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, email, rol } = req.body;
    try {
        const { error } = await supabase
            .from('usuarios')
            .update({ nombre, email, rol })
            .eq('id', id);
            
        if (error) throw error;
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const { error } = await supabase
            .from('usuarios')
            .delete()
            .eq('id', id);
            
        if (error) throw error;
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/', async (req, res) => {
    const { nombre, email, contraseña, rol } = req.body;
    try {
        const { error } = await supabase
            .from('usuarios')
            .insert([{ 
                nombre, 
                email, 
                contraseña: contraseña || '123456', 
                rol: rol || 'cliente' 
            }]);
            
        if (error) throw error;
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;