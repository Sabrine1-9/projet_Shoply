// ===== Dashboard.js Clean =====

// ===== Gestion Panels Individuels =====
function togglePanel(panel, menu, callback) {
    if (!panel || !menu) return;

    const isActive = panel.classList.contains("show");

    if (isActive) {
        panel.classList.remove("show");
        menu.classList.remove("active");
    } else {
        panel.classList.add("show");
        menu.classList.add("active");
        if (callback) callback();
    }
}

// ===== Elements DOM =====
const usernameSpan = document.getElementById("username");

const menuProfile = document.getElementById("menu-profile");
const menuOrders = document.getElementById("menu-orders");
const menuFavorites = document.getElementById("menu-favorites");
const menuComments = document.getElementById("menu-comments");
const menuLogout = document.getElementById("menu-logout");

const panelProfile = document.getElementById("panel-profile");
const panelOrders = document.getElementById("panel-orders");
const panelFavorites = document.getElementById("panel-favorites");
const panelComments = document.getElementById("panel-comments");
const logoutSection = document.getElementById("logout-section");

const profileName = document.getElementById("profile-name");
const profileEmail = document.getElementById("profile-email");
const profilePhone = document.getElementById("profile-phone");

const logoutBtn = document.getElementById("logout-btn");

// ===== Récupérer l'utilisateur connecté =====
const currentUser = JSON.parse(localStorage.getItem("currentuser"));
const token = localStorage.getItem("token");

if (!currentUser || !token) {
    window.location.href = "../view/login.html";
} else {
    usernameSpan.textContent = currentUser.name;
    profileName.textContent = currentUser.name;
    profileEmail.textContent = currentUser.email;
    profilePhone.textContent = currentUser.phone ;
}

// ===== Menu Event Listeners =====
menuProfile?.addEventListener("click", () => togglePanel(panelProfile, menuProfile));
menuOrders?.addEventListener("click", () => togglePanel(panelOrders, menuOrders, displayOrders));
menuFavorites?.addEventListener("click", () => togglePanel(panelFavorites, menuFavorites, displayFavorites));
menuComments?.addEventListener("click", () => togglePanel(panelComments, menuComments, displayComments));
menuLogout?.addEventListener("click", () => togglePanel(logoutSection, menuLogout));

// ===== Déconnexion =====
logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("currentuser");
    localStorage.removeItem("token");
    window.location.href = "../view/login.html";
});

// ===== Display Orders =====
async function displayOrders() {
    if (!panelOrders) return;

    panelOrders.innerHTML = `<h2>Mes commandes</h2>`;
    let localOrders = JSON.parse(localStorage.getItem("ordersHistory")) || [];

    try {
        const response = await fetch(`http://localhost:3000/orders?userId=${currentUser.id}`, {
            headers: { "Authorization": `Bearer ${token}` }
        });
        if (!response.ok) throw new Error("Impossible de récupérer les commandes");

        const allOrders = await response.json();
        localOrders = allOrders.filter(order => order.user.id === currentUser.id);
        localStorage.setItem("ordersHistory", JSON.stringify(localOrders));
    } catch (err) {
        console.error(err);
        panelOrders.innerHTML += "<p>Erreur lors du chargement des commandes.</p>";
        return;
    }

    if (localOrders.length === 0) {
        panelOrders.innerHTML += "<p>Aucune commande passée pour le moment.</p>";
        return;
    }

    localOrders.forEach(order => {
        const div = document.createElement("div");
        div.className = "order-item";
        div.style.cssText = "border:1px solid #ccc; padding:10px; margin-bottom:10px; border-radius:5px; background:#fafafa;";

        let itemsHtml = "";
        order.items.forEach(item => {
            const qty = item.quantity || item.qty;
            itemsHtml += `<p>${item.name} x${qty} - ${item.price} DH</p>`;
        });

        div.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3>Commande #${order.id} - ${new Date(order.createdAt).toLocaleString()}</h3>
                <div>
                    <button class="view-receipt-btn" style="background:#007bff;color:white;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;">Voir reçu</button>
                    <button class="remove-history-btn" style="background:#ff4d4d;color:white;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;">Supprimer</button>
                </div>
            </div>
            <div>${itemsHtml}</div>
            <p><strong>Total: ${order.total} DH</strong></p>
        `;

        // Bouton Supprimer
        div.querySelector(".remove-history-btn")?.addEventListener("click", () => {
            localOrders = localOrders.filter(o => o.id !== order.id);
            localStorage.setItem("ordersHistory", JSON.stringify(localOrders));
            div.remove();
            if (localOrders.length === 0) panelOrders.innerHTML += "<p>Aucune commande passée pour le moment.</p>";
        });

        // Bouton Voir reçu
        div.querySelector(".view-receipt-btn")?.addEventListener("click", () => {
            window.location.href = `receipt.html?id=${order.id}`;
        });

        panelOrders.appendChild(div);
    });
}

// ===== Display Favorites =====
async function displayFavorites() {
    if (!panelFavorites) return;

    panelFavorites.innerHTML = `<h2>Favoris</h2>`;

    try {
        const response = await fetch(`http://localhost:3000/favorites/user/${currentUser.id}`, {
            headers: { "Authorization": `Bearer ${token}` }
        });
        if (!response.ok) throw new Error("Impossible de récupérer les favoris");

        const favorites = await response.json();
        if (!favorites.length) {
            panelFavorites.innerHTML += "<p>Vos produits favoris apparaîtront ici.</p>";
            return;
        }

        favorites.forEach(fav => {
            const p = fav.product;
            const div = document.createElement("div");
            div.className = "favorite-product";
            div.innerHTML = `
                <img class="favorite-image" src="../../assets/${p.image}" alt="${p.name}">
                <div class="favorite-info">
                    <div class="favorite-name">${p.name}</div>
                    <div class="favorite-price">${p.price} DH</div>
                </div>
            `;
            panelFavorites.appendChild(div);
        });

    } catch (err) {
        console.error(err);
        panelFavorites.innerHTML += "<p>Erreur lors du chargement des favoris.</p>";
    }
}

// ===== Display User Comments =====
async function displayComments() {
    if (!panelComments) return;

    panelComments.innerHTML = `<h2>Mes commentaires</h2>`;

    try {
        const response = await fetch(`http://localhost:3000/reviews/user/${currentUser.id}`, {
            headers: { "Authorization": `Bearer ${token}` }
        });
        if (!response.ok) throw new Error("Impossible de récupérer les commentaires");

        const reviews = await response.json();
        if (!reviews.length) {
            panelComments.innerHTML += "<p>Vous n'avez fait aucun commentaire pour le moment.</p>";
            return;
        }

        reviews.forEach(review => {
            const div = document.createElement("div");
            div.className = "review-item";
            div.style.cssText = "border:1px solid #ccc; padding:10px; margin-bottom:10px; border-radius:5px; background:#fafafa;";

            div.innerHTML = `
                <p><strong>Produit:</strong> ${review.product.name}</p>
                <p><strong>Commentaire:</strong> ${review.comment || "N/A"}</p>
                <p><strong>Note:</strong> ${review.rating || "N/A"} ⭐</p>
                <div style="margin-top:5px;">
                    <button class="delete-review-btn" style="background:#ff4d4d;color:white;border:none;padding:5px 10px;border-radius:4px;cursor:pointer;">Supprimer</button>
                </div>
            `;

            div.querySelector(".delete-review-btn")?.addEventListener("click", async () => {
                if (!confirm("Supprimer ce commentaire ?")) return;
                try {
                    const res = await fetch(`http://localhost:3000/reviews/${review.id}`, {
                        method: "DELETE",
                        headers: { "Authorization": `Bearer ${token}` }
                    });
                    if (!res.ok) throw new Error("Erreur suppression");
                    div.remove();
                } catch (err) {
                    console.error(err);
                    alert("Impossible de supprimer le commentaire.");
                }
            });

            panelComments.appendChild(div);
        });

    } catch (err) {
        console.error(err);
        panelComments.innerHTML += "<p>Erreur lors du chargement de vos commentaires.</p>";
    }
}
