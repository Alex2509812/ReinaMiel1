let productosData = [];
let carrito = [];

// Obtener productos del Backend
async function cargarProductos() {
    try {
        // CORRECCIÓN: Quitamos 'http://localhost:3001'. 
        // Al usar '/api/productos', funcionará tanto en tu PC como en Vercel.
        const respuesta = await fetch('/api/productos');
        
        if (!respuesta.ok) throw new Error("No se pudo obtener la información.");
        
        productosData = await respuesta.json();
        renderizarProductos(productosData);
    } catch (error) {
        console.error("Error al cargar productos:", error);
        const contenedor = document.getElementById('contenedor-productos');
        if (contenedor) {
            contenedor.innerHTML = "<p>Error al conectar con la tienda. Verifica tu conexión.</p>";
        }
    }
}

// Renderizar los productos en la pagina
function renderizarProductos(lista) {
    const contenedor = document.getElementById('contenedor-productos');
    if (!contenedor) return; 
    
    contenedor.innerHTML = "";

    lista.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'producto-card';
        // CORRECCIÓN: Usamos 'prod.description' (en inglés) porque así aparece en la foto de tu DB.
        card.innerHTML = `
            <img src="${prod.imagen_url}" alt="${prod.nombre}">
            <h3>${prod.nombre}</h3>
            <p>${prod.description || 'Sin descripción disponible'}</p>
            <span class="precio">$${prod.precio}</span>
            <button class="btn-agregar" onclick="agregarAlCarrito(${prod.id})">Añadir al Carrito</button>
        `;
        contenedor.appendChild(card);
    });
}

// --- El resto de tus funciones (agregarAlCarrito, eliminar, etc.) se quedan igual ---

function agregarAlCarrito(id) {
    const producto = productosData.find(p => p.id === id);
    if (!producto) return;

    const itemEnCarrito = carrito.find(item => item.id === id);

    if (itemEnCarrito) {
        itemEnCarrito.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    
    actualizarInterfazCarrito();
}

function actualizarInterfazCarrito() {
    const contenedorItems = document.getElementById('items-carrito');
    const totalElemento = document.getElementById('precio-total');
    
    if (!contenedorItems || !totalElemento) return;

    contenedorItems.innerHTML = ""; 
    let totalGeneral = 0;

    if (carrito.length === 0) {
        contenedorItems.innerHTML = "<p>Tu panal está vacío 🍯</p>";
    } else {
        carrito.forEach((item, index) => {
            const subtotal = parseFloat(item.precio) * item.cantidad;
            totalGeneral += subtotal;

            const div = document.createElement('div');
            div.className = 'item-carrito';
            div.style = "display: flex; justify-content: space-between; margin-bottom: 8px; border-bottom: 1px solid #eee; padding-bottom: 4px;";
            div.innerHTML = `
                <div>
                    <strong>${item.nombre}</strong><br>
                    <small>${item.cantidad} x $${item.precio}</small>
                </div>
                <div>
                    <span>$${subtotal.toFixed(2)}</span>
                    <button onclick="eliminarDelCarrito(${index})" style="color:red; margin-left:10px; cursor:pointer; background:none; border:none;">×</button>
                </div>
            `;
            contenedorItems.appendChild(div);
        });
    }

    totalElemento.innerText = `$${totalGeneral.toFixed(2)}`;
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarInterfazCarrito();
}

document.addEventListener('DOMContentLoaded', cargarProductos);