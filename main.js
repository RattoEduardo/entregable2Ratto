let Productos = []
let Carrito = []
let idContador = 1
bandera = true


const botonAgregar = document.getElementById("botonAgregar")
const contenedorFormulario = document.getElementById("contenedorFormulario")
const listaProductos = document.getElementById("listaProductos")
const botonVerCarrito = document.getElementById("botonVerCarrito")
const listaCarrito = document.getElementById("listaCarrito")

botonAgregar.addEventListener('click', () => {
    contenedorFormulario.style.display = 'block'
})

contenedorFormulario.addEventListener("submit", function (event){
    event.preventDefault()

    const nombre = document.getElementById("nombre").value
    const precio = document.getElementById("precio").value
    const cantidad = document.getElementById("cantidad").value
    const descripción = document.getElementById("descripción").value
    
    const producto = {
        id: idContador++,
        nombre: nombre,
        precio: precio,
        cantidad: cantidad,
        descripción: descripción,
    }

    Productos.push(producto)
    localStorage.setItem("productos", JSON.stringify(Productos))
    contenedorFormulario.reset()
    renderizarProductos()
})

botonVerCarrito.addEventListener("click", () => {
    if(listaCarrito.style.display === "none") {
        listaCarrito.style.display = "block"
    } else {
        listaCarrito.style.display = "none"
    }
})

function renderizarProductos() {
    listaProductos.innerHTML = ""

    Productos.forEach((producto) => {
        const renderDelProducto = document.createElement("div")
        renderDelProducto.classList.add("producto")

        renderDelProducto.innerHTML = `
        <h4>${producto.nombre}</h4>
        <p>Precio: $${producto.precio}</p>
        <p>Cantidad: ${producto.cantidad}</p>
        <p>${producto.descripción}</p>
        `

        const eliminarProducto = document.createElement("button")
        eliminarProducto.textContent = "Eliminar"
        eliminarProducto.addEventListener("click", () => deleteProducto(producto.id))

        const comprarProdcuto = document.createElement("button")
        comprarProdcuto.textContent = "Comprar"
        comprarProdcuto.addEventListener("click", () => {
            const cantidadElegida =parseInt(indicarCantidad.value)
            if(isNaN(cantidadElegida) || cantidadElegida <= 0) {
                return alert("Ingrese una cantidad valida")
            } else if(cantidadElegida > producto.cantidad) {
                return alert("No hay suficiente stock")
            } else {
                agregarAlCarrito(producto, cantidadElegida)
            }
        })

        const cantidadLabel = document.createElement("label")
        cantidadLabel.textContent = "Cantidad: "

        const indicarCantidad = document.createElement("input")
        indicarCantidad.type = "number"
        indicarCantidad.min = 1
        indicarCantidad.max = producto.cantidad
        

        listaProductos.appendChild(renderDelProducto)
        renderDelProducto.appendChild(eliminarProducto)
        renderDelProducto.appendChild(comprarProdcuto)
        renderDelProducto.appendChild(cantidadLabel)
        renderDelProducto.appendChild(indicarCantidad)
    })
}

document.addEventListener("DOMContentLoaded", () => {
    const guardados = JSON.parse(localStorage.getItem("productos")) || []
    Productos.push(...guardados)

    const carritoGuardado = JSON.parse(localStorage.getItem("carrito")) || []
    Carrito.push(...carritoGuardado)

    renderizarProductos()
    renderizarCarrito()
})


function deleteProducto(id) {
    Productos = Productos.filter((producto) => producto.id !== id)
    localStorage.setItem("productos", JSON.stringify(Productos))
    renderizarProductos()
}

function agregarAlCarrito(producto) {
    Carrito.push(producto)
    localStorage.setItem("carrito", JSON.stringify(Carrito))
    renderizarCarrito()
}

function agregarAlCarrito(producto, cantidadElegida) {
    const itemCarrito = Carrito.find(item => item.id === producto.id)

    if(itemCarrito) {
        itemCarrito.cantidad = parseInt(itemCarrito.cantidad) + cantidadElegida
    } else {
        Carrito.push({
            ...producto,
            cantidad: cantidadElegida
        })
    }

    producto.cantidad -= cantidadElegida

    localStorage.setItem("carrito", JSON.stringify(Carrito))
    localStorage.setItem("productos", JSON.stringify(Productos))

    renderizarCarrito()
    renderizarProductos()
}

function renderizarCarrito() {
    listaCarrito.innerHTML = ""

    const carritoTarjeta = document.createElement("div")
    carritoTarjeta.classList.add("carritoTarjeta")

    let total = 0

    Carrito.forEach((producto, index) => {
        const renderCarrito = document.createElement("p")
        const subtotal = producto.precio * producto.cantidad
        total += subtotal
        renderCarrito.classList.add("carritoProducto")
        renderCarrito.innerHTML = `
        <p>${producto.nombre} x${producto.cantidad} - $${subtotal}</p>`
        carritoTarjeta.appendChild(renderCarrito)

        const eliminarDelCarrito = document.createElement("button")
        eliminarDelCarrito.textContent = "Eliminar"
        eliminarDelCarrito.addEventListener("click", () => {
            const productoOriginal = Productos.find(p => p.id === producto.id)
            if(productoOriginal) {
                productoOriginal.cantidad += producto.cantidad
            }

            Carrito.splice(index, 1)
            localStorage.setItem("carrito", JSON.stringify(Carrito))
            localStorage.setItem("productos", JSON.stringify(Productos))

            renderizarCarrito()
            renderizarProductos()
        })

        renderCarrito.appendChild(eliminarDelCarrito)
    })

    const totalDiv = document.createElement("p")
    totalDiv.classList.add("totalDiv")
    totalDiv.innerHTML = `
    <p>Total: $${total}</p>`
    carritoTarjeta.appendChild(totalDiv)

    listaCarrito.appendChild(carritoTarjeta)
}