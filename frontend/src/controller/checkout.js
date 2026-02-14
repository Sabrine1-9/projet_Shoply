// ===== CHECK CONNECTION =====
const currentUser = JSON.parse(localStorage.getItem("currentuser"));
const token = localStorage.getItem("token");

if (!currentUser || !token) {
    alert("Vous devez être connecté pour passer une commande !");
    window.location.href = "../view/login.html";
}

// S'assurer que le DOM est chargé
document.addEventListener("DOMContentLoaded", () => {
    const summaryItems = document.getElementById("summaryItems");
    const totalPriceEl = document.getElementById("totalPrice");
    const form = document.getElementById("checkoutForm");

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // ===== AFFICHER LE PANIER =====
    function displaySummary() {
        if (!summaryItems || !totalPriceEl) return;

        let total = 0;
        summaryItems.innerHTML = "";

        if (!cart.length) {
            summaryItems.innerHTML = "<p>Panier vide ❌</p>";
            totalPriceEl.innerText = "Total: 0 DH";
            return;
        }

        cart.forEach(item => {
            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 1;
            const subtotal = price * quantity;
            total += subtotal;

            summaryItems.innerHTML += `
                <div class="summary-item">
                    <span>${item.name} (${item.size}) x${quantity}</span>
                    <span>${subtotal} DH</span>
                </div>
            `;
        });

        totalPriceEl.innerText = `Total: ${total} DH`;
    }

    displaySummary();

    // ===== VALIDATION FORMULAIRE =====
    if (form) {
        form.addEventListener("submit", async (e) => {
            e.preventDefault();

            if (!cart.length) {
                alert("Votre panier est vide !");
                return;
            }

            const name = document.getElementById("name")?.value.trim();
            const email = document.getElementById("email")?.value.trim();
            const address = document.getElementById("address")?.value.trim();
            const phone = document.getElementById("phone")?.value.trim();
            const ville = document.getElementById("ville")?.value.trim();
            const paymentMethod = document.querySelector("input[name='payment']:checked")?.value;

            // Validation simple
            const validateEmail = email => /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);
            const validatePhone = phone => /^[0-9]{10}$/.test(phone);

            if (!name || !email || !address || !phone || !paymentMethod || !ville) {
                alert("Veuillez remplir tous les champs !");
                return;
            }
            if (!validateEmail(email)) {
                alert("Email doit être au format @gmail.com");
                return;
            }
            if (!validatePhone(phone)) {
                alert("Le téléphone doit contenir exactement 10 chiffres.");
                return;
            }

            const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

            const orderData = {
                userId: currentUser.id,
                customerName: name,
                email,
                phone,
                address,
                city: ville,
                paymentMethod,
                items: cart.map(item => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    size: item.size
                })),
                total
            };

            try {
                const response = await fetch("http://localhost:3000/orders", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },
                    body: JSON.stringify(orderData)
                });

                const data = await response.json();

                if (response.ok) {
                    // Vider le panier
                    localStorage.removeItem("cart");
                    cart = [];
                    displaySummary();

                    // Afficher modal commande confirmée
                    showOrderSuccessModal(data.id, orderData.items);

                } else {
                    alert(data.message || "Erreur lors de la création !");
                }
            } catch (err) {
                console.error(err);
                alert("Erreur serveur.");
            }
        });
    }

    // ===== MODAL COMMANDE CONFIRMEE =====
    function showOrderSuccessModal(orderId, items = []) {
        const modal = document.createElement("div");
        modal.className = "order-modal";

        modal.innerHTML = `
            <div class="order-modal-content">
                <h2>Commande confirmée 🎉</h2>
                <p>Votre commande a été enregistrée avec succès.</p>
                <div class="order-modal-buttons">
                    <button id="viewReceiptBtn">Voir le reçu</button>
                    <button id="ignoreBtn">Ignorer</button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        // Voir le reçu → ouvrir reçu + ouvrir avis
        const viewBtn = document.getElementById("viewReceiptBtn");
        const ignoreBtn = document.getElementById("ignoreBtn");

        viewBtn?.addEventListener("click", () => {
            window.open("../view/receipt.html?id=" + orderId, "_blank");
            if (items && items.length) showReviewModal(items);
            modal.remove();
        });

        // Ignorer → ouvrir avis directement
        ignoreBtn?.addEventListener("click", () => {
            if (items && items.length) showReviewModal(items);
            modal.remove();
        });

        // Fermer modal si clique hors du contenu
        modal.addEventListener("click", (e) => {
            if (e.target === modal) modal.remove();
        });
    }

    // ===== MODAL AJOUTER DES AVIS =====
    function showReviewModal(items) {
        if (!items || !items.length) return; // Sécurité

        let index = 0;
        const modal = document.createElement("div");
        modal.className = "review-modal";
        document.body.appendChild(modal);

        function showNextProduct() {
            if (index >= items.length) {
                modal.remove();
                alert("Merci pour votre achat ❤️");
                return;
            }

            const item = items[index];
            modal.innerHTML = `
                <div class="review-modal-content">
                    <h3>${item.name}</h3>
                    <textarea placeholder="Votre commentaire"></textarea>
                    <select>
                        <option value="">Note (optionnel)</option>
                        <option value="1">1 ⭐</option>
                        <option value="2">2 ⭐</option>
                        <option value="3">3 ⭐</option>
                        <option value="4">4 ⭐</option>
                        <option value="5">5 ⭐</option>
                    </select>
                    <div class="review-buttons">
                        <button id="sendReviewBtn">Envoyer</button>
                        <button id="skipReviewBtn">Ignorer</button>
                    </div>
                </div>
            `;

            document.getElementById("sendReviewBtn")?.addEventListener("click", async () => {
                const comment = modal.querySelector("textarea")?.value.trim();
                const rating = parseInt(modal.querySelector("select")?.value) || null;

                if (!comment && !rating) {
                    alert("Ajoutez un commentaire ou une note.");
                    return;
                }

                try {
                    await fetch("http://localhost:3000/reviews", {
                        method: "POST",
                        headers: { 
                            "Content-Type": "application/json",
                            "Authorization": `Bearer ${token}`
                        },
                        body: JSON.stringify({
                            userId: currentUser.id,
                            productId: item.id,
                            comment,
                            rating
                        })
                    });
                } catch (err) {
                    console.error(err);
                    alert("Erreur lors de l'envoi du commentaire.");
                }

                index++;
                showNextProduct();
            });

            document.getElementById("skipReviewBtn")?.addEventListener("click", () => {
                index++;
                showNextProduct();
            });
        }

        showNextProduct();
    }
});
