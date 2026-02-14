const cartItemsContainer = document.getElementById("cartItems");
const totalPriceEl = document.getElementById("totalPrice");
const checkoutBtn = document.getElementById("checkoutBtn");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Met à jour le compteur de panier
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) cartCount.innerText = cart.length;
}

// Sauvegarde le panier dans le localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Affiche le contenu du panier
function displayCart() {
   const currentuser = JSON.parse(localStorage.getItem("currentuser")); // vérifier connexion

  cartItemsContainer.innerHTML = "";
  let total = 0;

  if (!currentuser) {
    cartItemsContainer.innerHTML = "<p class='empty-cart'>Connectez-vous pour voir votre panier 🛒</p>";
    totalPriceEl.innerText = "";
    
    return;
  }

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p class='empty-cart'>Votre panier est vide 🛒</p>";
    totalPriceEl.innerText = "";
    return;
  }

  cart.forEach(item => {
    if (!item.quantity) item.quantity = 1;

    const subtotal = item.price * item.quantity;
    total += subtotal;

    const div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="../../assets/${item.image}" alt="${item.name}">

      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>Prix: ${item.price} DH</p>

        <div class="qty-controls">
          <button class="minusBtn">➖</button>
          <span class="qty">${item.quantity}</span>
          <button class="plusBtn">➕</button>
        </div>

        <p class="subtotal">Sous-total: ${subtotal} DH</p>

        <button class="removeBtn">Supprimer ❌</button>
      </div>
    `;

    // ➕ quantité
    div.querySelector(".plusBtn").addEventListener("click", () => {
      item.quantity++;
      saveCart();
      displayCart();
      updateCartCount();
    });

    // ➖ quantité
    div.querySelector(".minusBtn").addEventListener("click", () => {
      if (item.quantity > 1) {
        item.quantity--;
      } else {
        cart = cart.filter(i => i.id !== item.id);
      }
      saveCart();
      displayCart();
      updateCartCount();
    });

    // ❌ supprimer
    div.querySelector(".removeBtn").addEventListener("click", () => {
      cart = cart.filter(i => i.id !== item.id);
      saveCart();
      displayCart();
      updateCartCount();
    });

    cartItemsContainer.appendChild(div);
  });

  totalPriceEl.innerText = `💰 Total général: ${total} DH`;
}

displayCart();

// Bouton pour passer au checkout
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Votre panier est vide!");
    return;
  }

  // Vérifie si l'utilisateur est connecté
  const currentuser = JSON.parse(localStorage.getItem("currentuser"));
  if (!currentuser) {
    alert("Veuillez vous connecter pour passer la commande.");
    window.location.href = "login.html";
    return;
  }

  // Redirection vers la page de checkout
  window.location.href = "checkout.html";
});
