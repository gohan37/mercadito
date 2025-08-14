const menuToggle = document.getElementById('menu-toggle'); 
const nav = document.getElementById('nav');

if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    const enlaces = nav.querySelectorAll('a');
    enlaces.forEach(enlace => {
        enlace.addEventListener('click', () => {
            nav.classList.remove('open');
        });
    });

    document.body.addEventListener('click', (e) => {
        if (nav.classList.contains('open') && !nav.contains(e.target) && e.target !== menuToggle) {
            nav.classList.remove('open');
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    console.log("Script cargado y listo");

    // Lista de productos (puedes agregar más fácilmente)
    const productos = [
        { id: "tomates", nombre: "Tomates", categoria: "Verdulería" },
        { id: "lechuga", nombre: "Lechuga", categoria: "Verdulería" },
        { id: "manzanas", nombre: "Manzanas", categoria: "Verdulería" },
        { id: "arroz", nombre: "Arroz", categoria: "Almacén" },
        { id: "pan", nombre: "Pan", categoria: "Almacén" },
        { id: "leche", nombre: "Leche", categoria: "Almacén" },
        { id: "carne", nombre: "Carne", categoria: "Carnicería" },
        { id: "pollo", nombre: "Pollo", categoria: "Carnicería" }
    ];

    const listaProductos = document.getElementById("listaProductos");
    const listaResumen = document.getElementById("listaResumen");

    // Agrupar productos por categoría
    const categorias = {};
    productos.forEach(prod => {
        if (!categorias[prod.categoria]) categorias[prod.categoria] = [];
        categorias[prod.categoria].push(prod);
    });

    // Insertar en HTML con select de cantidades
    for (let cat in categorias) {
        const catTitle = document.createElement("h3");
        catTitle.textContent = cat;
        catTitle.style.marginTop = "20px";
        listaProductos.appendChild(catTitle);

        categorias[cat].forEach(prod => {
            const item = document.createElement("div");
            item.classList.add("producto");
            item.innerHTML = `
                <input type="checkbox" id="${prod.id}" data-nombre="${prod.nombre}">
                <label for="${prod.id}">${prod.nombre}</label>
                <select data-cantidad="${prod.id}" style="display:none;">
                    <option value="">Cantidad</option>
                    <option value="0.5kg">0.5 kg</option>
                    <option value="1kg">1 kg</option>
                    <option value="2kg">2 kg</option>
                    <option value="3kg">3 kg</option>
                </select>
            `;
            listaProductos.appendChild(item);
        });
    }

    // Mostrar/ocultar select según checkbox
    document.querySelectorAll(".producto").forEach(prod => {
        const checkbox = prod.querySelector("input[type='checkbox']");
        const selectCantidad = prod.querySelector("select[data-cantidad]");

        checkbox.addEventListener("change", () => {
            selectCantidad.style.display = checkbox.checked ? "inline-block" : "none";
            actualizarResumen();
        });

        selectCantidad.addEventListener("change", actualizarResumen);
    });

    function actualizarResumen() {
        listaResumen.innerHTML = "";
        document.querySelectorAll(".producto").forEach(prod => {
            const checkbox = prod.querySelector("input[type='checkbox']");
            const selectCantidad = prod.querySelector("select[data-cantidad]");
            if (checkbox.checked && selectCantidad.value) {
                const li = document.createElement("li");
                li.textContent = `${checkbox.dataset.nombre} (${selectCantidad.value})`;
                listaResumen.appendChild(li);
            }
        });

        if (listaResumen.children.length === 0) {
            listaResumen.innerHTML = "<li>No hay productos seleccionados</li>";
        }
    }

    // Enviar pedido por WhatsApp
    document.getElementById("pedidoForm").addEventListener("submit", function(e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value;
        const direccion = document.getElementById("direccion").value;
        const telefono = document.getElementById("telefono").value;

        const productosSeleccionados = [];
        document.querySelectorAll(".producto").forEach(prod => {
            const checkbox = prod.querySelector("input[type='checkbox']");
            const selectCantidad = prod.querySelector("select[data-cantidad]");
            if (checkbox.checked && selectCantidad.value) {
                productosSeleccionados.push(`${checkbox.dataset.nombre} (${selectCantidad.value})`);
            }
        });

        if (productosSeleccionados.length === 0) {
            alert("Selecciona al menos un producto con cantidad.");
            return;
        }

        const mensaje = `*Nuevo Pedido*%0ANombre: ${nombre}%0ADirección: ${direccion}%0AWhatsApp: ${telefono}%0A%0A*Productos:*%0A- ${productosSeleccionados.join("%0A- ")}`;

        // Número de WhatsApp del mercado
        const numeroMercado = "+5403513441563"; // Cambiar por el real
        const url = `https://wa.me/${numeroMercado}?text=${mensaje}`;
        window.open(url, "_blank");
    });
});