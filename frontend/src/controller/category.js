

// Lire catégorie depuis l'URL
const params = new URLSearchParams(window.location.search);
//window.location.search  recupere la partie query de lurl ce qui est apres ?
//  puis new urlse.... transforme cette chaine en un objet facile a lire
const category = params.get("cat")?.toLowerCase();

const productsSection = document.querySelector(".products-section");
productsSection.innerHTML = "";

// Récupérer token et utilisateur
const token = localStorage.getItem("token");
const currentUser = JSON.parse(localStorage.getItem("currentuser"));

// ----- CHARGEMENT DES PRODUITS -----
async function loadProducts() {
  try {
    const response = await fetch("http://localhost:3000/products");
    if (!response.ok) throw new Error("Impossible de récupérer les produits");

    const products = await response.json();
    displayProducts(products);
  } catch (err) {
    console.error(err);
    productsSection.innerHTML = "<p>Erreur lors du chargement des produits.</p>";
  }
}

// ----- AFFICHAGE DES PRODUITS -----
async function displayProducts(products) {
  // Filtrer par catégorie
  const filteredProducts = products.filter(
    (p) => p.category.toLowerCase() === category
  );

  if (filteredProducts.length === 0) {
    productsSection.innerHTML = "<p>Aucun produit trouvé dans cette catégorie.</p>";
    return;
  }

  // Récupérer favoris depuis API si utilisateur connecté
  let favorites = [];
  if (currentUser && token) {
    try {
      const favResp = await fetch(`http://localhost:3000/favorites/user/${currentUser.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (favResp.ok) {
        const favData = await favResp.json();
        // IMPORTANT : utiliser productId pour matcher les produits
        favorites = favData.map(f => f.product.id);
      }
    } catch (err) {
      console.error("Erreur récupération favoris:", err);
    }
  }

  // créer les cartes produits 
  filteredProducts.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product");
    div.setAttribute("data-category", product.category);

    const isFav = favorites.includes(product.id);

    div.innerHTML = `
      <img src="../../assets/${product.image}" alt="${product.name}">
      <div class="product-description">${product.description}</div> 
      <div class="product-price">${product.price} DH</div>
      <div class="product-actions">
        
        <button class="favorite-icon">${isFav ? "❤️" : "♡"}</button>
      </div>
    `;

    productsSection.appendChild(div);

    // CLIQUE SUR PRODUIT → PAGE PRODUCT
    div.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      window.location.href = `../view/product.html?id=${product.id}`;
    });

    // FAVORIS
    const favBtn = div.querySelector(".favorite-icon");
    favBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(product.id, favBtn);
    });

   
  });
}

// ----- FONCTIONS FAVORIS -----
async function toggleFavorite(productId, btn) {
   if (!currentUser || !token) {
    alert("Connectez-vous pour gérer les favoris !");
    return;
  }
  try {
    if (btn.innerText === "❤️") {
      // Supprimer le favori
      await fetch("http://localhost:3000/favorites", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ userId: currentUser.id, productId })
      });
      btn.innerText = "♡";
      showMessage("Retiré des favoris");
    } else {
      // Ajouter le favori
      await fetch("http://localhost:3000/favorites", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ userId: currentUser.id, productId })
      });
      btn.innerText = "❤️";
      showMessage("Ajouté aux favoris");
    }
  } catch (err) {
    console.error("Erreur favoris:", err);
    alert("Impossible de modifier les favoris. Réessayez plus tard.");
  }
}
 

  

  

// ----- TOAST MESSAGES -----
function showMessage(msg) {
  const toast = document.createElement("div");
  toast.className = "toast-message";
  toast.innerText = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// LANCER LE CHARGEMENT
loadProducts();
