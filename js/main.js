let productos = []; // Lo iniciamos vacio


// lee archivo productos directo del archivo json local sin simular demora con una promesa
async function pedirProductos() {
  const respuesta = await fetch("./data/productos.json");
  if (!respuesta.ok) {
    throw new Error(`Error HTTP: ${respuesta.status}`);
  }
  const data = await respuesta.json();
  return data;
}


//Inicializamos carrito con localStorage. En lugar de arrancar con un array vacio chequea si hay algo guardado.
const carrito = JSON.parse(localStorage.getItem("carrito")) ?? []; //JSON.parse() convierte el texto de vuelta a objeto/array para poder usarlo en el codigo

// Funcion para guardar el carrito
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito)); //JSON.stringify() convierte objeto/array a texto para poder guardarlo en storage
}

function imprimirProductosEnHTML(listaProductos) {
  const contenedorProductos = document.getElementById("productos");
  contenedorProductos.innerHTML = ""; //vacia container antes para que no se dupliquen productos

  for (const producto of listaProductos) {
    const { id, nombre, descripcion, precio, imagen } = producto;

    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${imagen}" alt="${nombre}" class="card-img-top">
      <h3>${nombre}</h3>
      <p>${descripcion}</p>
      <h4 class="precio">$${precio}</h4>
      <button class="card-boton" id="${producto.id}${producto.nombre}"><b>Agregar al carrito</b></button>
    `;

    contenedorProductos.append(card); //agregamos al DOM

    // Buscamos el boton usando el mismo ID que definimos arriba
    const cardButton = document.getElementById(`${producto.id}${producto.nombre}`); //agregamos el evento para el boton de la tarjeta
    cardButton.addEventListener("click", () => {
      carrito.push(producto);
      guardarCarrito();
      imprimirCarrito(carrito);

      // Notificacion de Toastify
  Toastify({
    text: `¡${producto.nombre} agregado al carrito!`,
    duration: 3000,
    gravity: "bottom", 
    position: "center", 
    style: {
      background: "linear-gradient(to right, #00b09b, #96c93d)",
    }
  }).showToast();
    });
  }
}

//Imprimimos carrito

function imprimirCarrito(array) {
  const contenedorCarrito = document.getElementById("carrito");
  const totalCarrito = document.getElementById("total-carrito");

  contenedorCarrito.innerHTML = "";

  array.length === 0
  ? (contenedorCarrito.innerHTML = "<p>No hay nada en el carrito.</p>")
  : array.forEach(({ nombre, precio }, index) => {

      const div = document.createElement("div");
      div.className = "carrito-item";

      div.innerHTML = `
        <p class="carrito-nombre">${nombre}</p>
        <p class="carrito-precio">$${precio}</p>
        <button class="eliminar-producto" data-index="${index}">
          X
        </button>
      `;

      contenedorCarrito.append(div);
    });

  // Calculamos el total

  const total = array.reduce((acumulador, producto) => {
    return acumulador + producto.precio;
  }, 0);

  totalCarrito.innerHTML = `Total: $${total}`;

  // Agregamos eventos a los botones de eliminar

  const botonesEliminar = document.querySelectorAll(".eliminar-producto");

  botonesEliminar.forEach((boton) => {
    boton.addEventListener("click", () => {
      const indice = Number(boton.dataset.index);

      carrito.splice(indice, 1);

      guardarCarrito();
      imprimirCarrito(carrito);
    });
  });
}

//Para vaciar carrito

function vaciarCarrito() {
  carrito.length = 0;

  guardarCarrito();
  imprimirCarrito(carrito);
}

//Evento el boton de vaciar el carrito

const botonVaciar = document.getElementById("vaciar-carrito");

botonVaciar.addEventListener("click", () => {
  vaciarCarrito();
});

// Evento para finalizar compra

const botonComprar = document.getElementById("comprar-carrito");

botonComprar.addEventListener("click", () => {

  if (carrito.length === 0) {
  Swal.fire({
  icon: "error",
  title: "Tu carrito esta vacio...",
});
    return;
  }

  Swal.fire({
  position: "center",
  icon: "success",
  title: "Gracias por tu compra!",
  showConfirmButton: false,
  timer: 2000
});

  vaciarCarrito();
});

const inputBusqueda = document.getElementById("input-busqueda");
inputBusqueda.addEventListener("input", (event) => {

  const busqueda = event.target.value.toLowerCase() //lo que ingreso el usuario en el input de busqueda

  const productosFiltrados = productos.filter((producto) => producto.nombre.toLowerCase().startsWith(busqueda)
);

  imprimirProductosEnHTML(productosFiltrados)
});


iniciarProductos();


