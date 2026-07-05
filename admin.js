import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import {
  getDatabase,
  ref,
  onValue,
  update
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDfcx4L7npScMQsbad9qh9Zena6RFhprVU",
  authDomain: "cafechapito-qr.firebaseapp.com",
  databaseURL: "https://cafechapito-qr-default-rtdb.firebaseio.com",
  projectId: "cafechapito-qr",
  storageBucket: "cafechapito-qr.firebasestorage.app",
  messagingSenderId: "1066844766149",
  appId: "1:1066844766149:web:a3e818e33570f59cec95ac"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const listaPedidos = document.getElementById("listaPedidos");

onValue(ref(db, "pedidos"), (snapshot) => {
    listaPedidos.innerHTML = "";

    snapshot.forEach((pedidoSnap) => {

        const id = pedidoSnap.key;
        const pedido = pedidoSnap.val();

        let div = document.createElement("div");
        div.style.border = "1px solid #ccc";
        div.style.margin = "10px";
        div.style.padding = "10px";

        div.innerHTML = `
            <h3>${pedido.nombre}</h3>
            <p><b>Mesa:</b> ${pedido.mesa}</p>
            <p><b>Total:</b> S/ ${pedido.total}</p>
            <p><b>Estado:</b> ${pedido.estado}</p>

            <button onclick="cambiarEstado('${id}','En preparación')">
                En preparación
            </button>

            <button onclick="cambiarEstado('${id}','Listo para recoger')">
                Listo
            </button>
        `;

        listaPedidos.appendChild(div);

    });
});

window.cambiarEstado = function(id, estado) {
    update(ref(db, "pedidos/" + id), {
        estado: estado
    });
};