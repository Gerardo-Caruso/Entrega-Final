// Inicializamos la carga de productos desde el JSON con manejo visual de errores

async function iniciarProductos() {
  try {
    productos = await pedirProductos();
    imprimirProductosEnHTML(productos);
  } catch (error) {
    console.error("Error al cargar los productos:", error);

    Toastify({
      text: "No se pudieron cargar los productos.",
      duration: 3500,
      gravity: "bottom",
      position: "right",
      style: { background: "#dc2626" }
    }).showToast();

    const contenedorProductos = document.getElementById("productos");
    if (contenedorProductos) {
      contenedorProductos.innerHTML = "<h3>Hubo un problema al cargar los productos.</h3>";
    }
  }

  imprimirCarrito(carrito);
}

