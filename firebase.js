import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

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

window.db = db;
import {
  ref,
  push,
  onValue
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

window.ref = ref;
window.push = push;
window.onValue = onValue;