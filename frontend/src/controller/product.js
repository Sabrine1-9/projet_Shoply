const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

let product = null;

// Récupérer utilisateur et token
const currentUser = JSON.parse(localStorage.getItem("currentuser"));
const token = localStorage.getItem("token");

// ---------- CHARGER LE PRODUIT DEPUIS LE BACK ----------
async function loadProduct() {
  try {
    const response = await fetch(`http://localhost:3000/products/${id}`);

    if (!response.ok) {
      document.body.innerHTML = "<h2>Produit introuvable ❌</h2>";
      throw new Error("Produit non trouvé");
    }

    product = await response.json();
    initProduct();
  } catch (err) {
    console.error(err);
  }
}

loadProduct();

// ---------- INITIALISER LE PRODUIT ----------
async function initProduct() {
  document.getElementById("productDesc").innerText = product.description || "";
  document.getElementById("productPrice").innerText = product.price + " DH";
  document.getElementById("productLongDesc").innerText = product.longdescription || "";

  const thumbnails = document.getElementById("thumbnails");
  const mainImage = document.getElementById("mainImage");
  thumbnails.innerHTML = ""; // reset

  product.images.forEach((img, i) => {
    const image = document.createElement("img");
    image.src = "../../assets/" + img;
    image.alt = product.name;

    if (i === 0) mainImage.src = image.src;

    image.onclick = () => mainImage.src = image.src;
    thumbnails.appendChild(image);
  });

  await initFavorites();
  initSizes();
  initCart();
  displayReviews(); // afficher les avis après chargement du produit
}

// ---------- FAVORIS ----------
async function initFavorites() {
  const favBtn = document.querySelector(".fav-btn");
  if (!favBtn) return;

  let favorites = [];
  if (currentUser && token) {
    try {
      const resp = await fetch(`http://localhost:3000/favorites/user/${currentUser.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (resp.ok) {
        const data = await resp.json();
        favorites = data.map(f => f.product.id);
      }
    } catch (err) {
      console.error("Erreur récupération favoris:", err);
    }
  } 

  favBtn.innerHTML = favorites.includes(product.id) ? "❤️" : "♡";

  favBtn.addEventListener("click", async () => {
    if (!currentUser || !token) {
      alert("Connectez-vous pour gérer les favoris !");
      return;
    }

    try {
      if (favorites.includes(product.id)) {
        // supprimer
        await fetch("http://localhost:3000/favorites", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ userId: currentUser.id, productId: product.id })
        });
        favorites = favorites.filter(f => f !== product.id);
        favBtn.innerHTML = "♡";
        showMessage("Retiré des favoris");
      } else {
        // ajouter
        await fetch("http://localhost:3000/favorites", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ userId: currentUser.id, productId: product.id })
        });
        favorites.push(product.id);
        favBtn.innerHTML = "❤️";
        showMessage("Ajouté aux favoris");
      }

    } catch (err) {
      console.error("Erreur favoris:", err);
      alert("Impossible de modifier les favoris. Réessayez plus tard.");
    }
  });
}

// ---------- TAILLES ----------

let selectedSize = null;

function initSizes() {
  const sizesContainer = document.querySelector(".sizes");
  if (!sizesContainer || !product?.category) return;

  sizesContainer.innerHTML = "";
  selectedSize = null;

  let sizes = [];
  const category = product.category.toLowerCase().trim();

  if (["manteau", "robe", "vetements"].includes(category)) {
    sizes = ["S", "M", "L", "XL"];
  } 
  else if (category === "chaussure") {
    sizes = ["36", "37", "38", "39", "40", "41"];
  } 
  else if (category === "accessoire") {
    sizes = ["Taille Unique"];
  }

  sizes.forEach((size, index) => {
    const btn = document.createElement("button");
    btn.innerText = size;

    btn.addEventListener("click", () => {
      document.querySelectorAll(".sizes button")
        .forEach(b => b.classList.remove("active"));

      btn.classList.add("active");
      selectedSize = size;
    });

    sizesContainer.appendChild(btn);

    // auto sélection si taille unique
    if (sizes.length === 1 && index === 0) {
      btn.classList.add("active");
      selectedSize = size;
    }
  });
}

// ---------- PANIER -
function initCart() {
  const addBtn = document.querySelector(".add-cart-btn");
  if (!addBtn || !product) return;

  addBtn.onclick = () => {

    const category = product.category?.toLowerCase().trim();

    if (!selectedSize && category === "accessoires") {
      selectedSize = "Taille Unique";
    }

    if (!selectedSize) {
      showMessage("Choisissez une taille ⚠️");
      return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images?.[0] || "",
      size: selectedSize,
      quantity: 1
    });

    localStorage.setItem("cart", JSON.stringify(cart));
    showMessage("Ajouté au panier 🛒");
  };
}

// ---------- TOAST MESSAGE ----------
function showMessage(text) {
  const toast = document.createElement("div");
  toast.className = "toast-message";
  toast.innerText = text;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// ---------- AFFICHER LES AVIS ----------
async function displayReviews() {
  const reviewlist = document.getElementById("reviewsList");
  if (!reviewlist) return;

  try {
    const resp = await fetch(`http://localhost:3000/reviews/product/${product.id}`);
    if (!resp.ok) throw new Error("Impossible de récupérer les avis");

    const reviews = await resp.json();
    reviewlist.innerHTML = "";

    reviews.forEach(r => {
      const userName = r.user ? r.user.name : "Utilisateur supprimé";
      const rating = r.rating ?? "Non noté";
      const comment = r.comment ?? "";

      const div = document.createElement("div");
      div.className = "review";
      div.innerHTML = `
        <strong>${userName}</strong>  ${rating} ⭐
        <p>${comment}</p>
      `;
      reviewlist.appendChild(div);
    });

    if (reviews.length === 0) {
      reviewlist.innerHTML = "<p>Aucun avis pour ce produit.</p>";
    }

  } catch (err) {
    console.error(err);
    reviewlist.innerHTML = "<p>Impossible de charger les avis.</p>";
  }
}
