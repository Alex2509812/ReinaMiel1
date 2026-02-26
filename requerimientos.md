# Proyecto Web: Apicultura

## Descripción
Plataforma web para la venta y catálogo de productos derivados de la miel (miel pura, shampoos, bálsamos, mascarillas,etc).
**Stack:** HTML/CSS/JS (Frontend) + Express.js (Backend) + PostgreSQL (Base de datos).
**Envio Correos:** https://formspree.io/ o formspree

---

## Estructura del Proyecto

/proyecto-apicultura
│
├── /public                 # FRONTEND (Archivos estáticos)
│   ├── /assets
│   │   ├── /img            # Fotos de productos, logos, iconos
│   │   └── /css            # styles.css (Hoja de estilos principal)
│   ├── /js                 # scripts.js (Lógica: carrito)
│   ├── /pages              # 📂 Secciones del sitio
│   │   ├── nosotros.html   # Historia, misión y visión
│   │   ├── catalogo.html   # Galería de productos (Grid)
│   │   ├── contacto.html   # Formulario y Mapa (Google Maps)
│   │   ├── carrito.html    # Tabla de resumen de compra
│   │   └── admin.html      # Panel de gestión (CRUD de productos)
│   └── index.html          # 🏠 Página Principal (Landing Page)
│
├── /backend                # BACKEND (Servidor)
│   ├── /config             # Conexión a Base de Datos (db.js)
│   └── /routes             # Endpoints (ej: GET /api/productos)
│
├── consultas.sql           # Script SQL para crear las tablas
├── package.json            # Dependencias del proyecto
└── server.js               # Punto de entrada (Configuración de Express)