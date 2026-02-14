// ===== CHECK CONNECTION =====
const currentUser = JSON.parse(localStorage.getItem("currentuser"));
const token = localStorage.getItem("token");

if (!currentUser || !token) {
    alert("Vous devez être connecté !");
    window.location.href = "../view/login.html";
}

// ===== RECUPERER L'ID DE COMMANDE =====
const params = new URLSearchParams(window.location.search);
const orderId = params.get("id");

if (!orderId) {
    alert("Commande invalide !");
    window.location.href = "index.html";
}

// ===== ELEMENTS HTML =====
const orderIdEl = document.getElementById("orderId");
const receiptItemsEl = document.getElementById("receiptItems");
const totalPriceEl = document.getElementById("totalPrice");
const customerInfoEl = document.getElementById("customerInfo"); // nouvel élément

orderIdEl.innerText = orderId;

// ===== RECUPERER LA COMMANDE =====
async function fetchOrder() {
    try {
        const response = await fetch(`http://localhost:3000/orders/${orderId}`, {
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (!response.ok) throw new Error("Commande introuvable");

        const order = await response.json();

        // Afficher les infos client
        customerInfoEl.innerHTML = `
            <p><strong>Nom :</strong> ${order.customerName}</p>
            <p><strong>Email :</strong> ${order.email}</p>
            <p><strong>Téléphone :</strong> ${order.phone}</p>
            <p><strong>Ville :</strong> ${order.city}</p>
            <p><strong>Adresse :</strong> ${order.address}</p>
            <p><strong>Méthode de paiement :</strong> ${order.paymentMethod}</p>
        `;

        // Afficher les produits
        let total = 0;
        receiptItemsEl.innerHTML = "";

        order.items.forEach(item => {
            const subtotal = item.price * item.quantity;
            total += subtotal;

            const div = document.createElement("div");
            div.className = "receipt-item";
            div.innerHTML = `
                <span>${item.name} (${item.size}) x${item.quantity}</span>
                <span>${subtotal} DH</span>
            `;
            receiptItemsEl.appendChild(div);
        });

        totalPriceEl.innerText = `Total: ${total} DH`;

    } catch (err) {
        console.error(err);
        alert("Erreur lors de la récupération de la commande.");
    }
}

fetchOrder();


