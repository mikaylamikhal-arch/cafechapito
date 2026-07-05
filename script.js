let carrito = [];
let total = 0;

function agregarCarrito(nombre, precio) {

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    total += precio;

    mostrarCarrito();
}

function mostrarCarrito() {

    const lista = document.getElementById("lista-carrito");
    const totalTexto = document.getElementById("total");

    lista.innerHTML = "";

    carrito.forEach(producto => {

        const li = document.createElement("li");
        li.textContent = producto.nombre + " - S/ " + producto.precio.toFixed(2);

        lista.appendChild(li);

    });

    totalTexto.textContent = total.toFixed(2);

}function mostrarFormulario() {
    document.getElementById("formularioPedido").style.display = "block";
}
function enviarPedido() {

    let nombre = document.getElementById("nombreCliente").value;
    let mesa = document.getElementById("mesaCliente").value;

    if (nombre === "" || mesa === "") {
        alert("Por favor completa tu nombre y número de mesa.");
        return;
    }

    const pedido = {
        nombre: nombre,
        mesa: mesa,
        productos: carrito,
        total: total,
        estado: "Pedido enviado"
    };

    const nuevoPedido = window.push(window.ref(window.db, "pedidos"), pedido);

    localStorage.setItem("pedidoID", nuevoPedido.key);

    escucharEstadoPedido();

alert("✅ Pedido enviado\n\nCliente: " + nombre + "\nMesa: " + mesa);

    carrito = [];
    total = 0;
    mostrarCarrito();

    document.getElementById("nombreCliente").value = "";
    document.getElementById("mesaCliente").value = "";
    document.getElementById("formularioPedido").style.display = "none";
}

function escucharEstadoPedido() {

    const id = localStorage.getItem("pedidoID");

    if (!id) return;

    document.getElementById("estadoPedido").style.display = "block";

    window.onValue(
        window.ref(window.db, "pedidos/" + id),
        (snapshot) => {

            if (snapshot.exists()) {

                const pedido = snapshot.val();

                document.getElementById("textoEstado").innerHTML =
                    "Estado: <b>" + pedido.estado + "</b>";

            }

        }
    );

}

escucharEstadoPedido();