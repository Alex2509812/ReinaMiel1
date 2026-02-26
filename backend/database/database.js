const { createClient } = require('@supabase/supabase-js');

// Vercel buscará estas variables en su configuración de "Environment Variables"
const supabaseUrl = process.env.SUPABASE_URL || 'https://ykdwbnvkqlblpberahgq.supabase.co';
const supabaseKey = process.env.SUPABASE_KEY || 'sb_publishable_EGHK6gUKkVPJYgCyG6oezQ_w7nkTKA6';

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;