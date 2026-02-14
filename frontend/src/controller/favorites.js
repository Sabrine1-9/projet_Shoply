

// ===== ACCOUNT ICON =====
const account = document.getElementById("account");
const username = document.getElementById("username");
const currentuser = JSON.parse(localStorage.getItem("currentuser"));
const token = localStorage.getItem("token");


// ===== FAVORITES DATA =====

const favoritesItems = document.getElementById("favoritesItems");

async function displayFavorites() {
  if (!favoritesItems) return;
  favoritesItems.innerHTML = "";

  if (!currentuser || !token) {
    favoritesItems.innerHTML = "<p>Connectez-vous pour voir vos favoris.</p>";
    return;
  }
    try {
        const response = await fetch(`http://localhost:3000/favorites/user/${currentuser.id}`,{
           headers: { Authorization: `Bearer ${token}` }
        });
      if (!response.ok) throw new Error("Impossible de récupérer les favoris");// produit introuvable

      const favoritess = await response.json();
       if (favoritess.length === 0) {
      favoritesItems.innerHTML = "<p>Vous n'avez aucun produit en favoris.</p>";
      return;
    }
       favoritess.forEach(fav => {
        const product=fav.product;

      const div = document.createElement("div");
      div.classList.add("favorite-product");
      div.innerHTML = `
        <img src="../../assets/${product.image}" alt="${product.name}" class="favorite-image">
        <div class="favorite-info">
          <div class="favorite-name">${product.name}</div>
          <div class="favorite-price">${product.price} DH</div>
          <button class="remove-btn">Supprimer</button>
        </div>
      `;
     div.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-btn")) return; // ne pas déclencher le clic produit
    if (!product.id) {
        alert("Produit invalide !");
        return;
    }
    window.location.href = `product.html?id=${product.id}`;
});


      // Supprimer du favori
      div.querySelector(".remove-btn").addEventListener("click", async () => {
          if (!currentuser || !token) {
           alert("Connectez-vous pour gérer les favoris !");
            return;
           }

        try{
           // Supprimer sur le backend
           await fetch("http://localhost:3000/favorites", {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            }, body: JSON.stringify({ userId: currentuser.id, productId: product.id })
          });
          div.remove();
          
          showMessage(`${product.name} retiré des favoris`);
        } catch (err) {
          console.error("Erreur suppression favori:", err);
          alert("Impossible de retirer ce produit. Réessayez plus tard.");
        }
      });
      favoritesItems.appendChild(div);
    });
    } catch (err) {
      favoritesItems.innerHTML = "<p>Erreur lors du chargement des favoris.</p>";
  }
    }

    function showMessage(msg) {
  const toast = document.createElement("div");
  toast.className = "toast-message";
  toast.innerText = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// Initial display
displayFavorites();
