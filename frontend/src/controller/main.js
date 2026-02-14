

// ===== SIDEBAR TOGGLE =====
const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");
const favorites = document.getElementById("favorites");

if (menuBtn && sidebar) {
  menuBtn.addEventListener("click", () => {
    sidebar.style.left = sidebar.style.left === "0px" ? "-250px" : "0px";
  });
}

document.querySelectorAll("#sidebar ul li").forEach(li => {
  li.addEventListener("click", () => {
    const category = li.innerText.toLowerCase(); // récupère le texte et met en minuscule
    if(category === "tous") window.location.href ="../view/index.html";
    else{
    window.location.href = `../view/category.html?cat=${category}`;
    }
  });
});


// ===== FAVORITES ICON CLICK =====
if (favorites) {
  favorites.addEventListener("click", () => {
    window.location.href = "../view/favorites.html";
  });
}

// ===== REDIRECTION CATEGORY =====
function goToCategory(cat) {
  window.location.href = `../view/category.html?cat=${cat}`;
}

// ===== CURRENTUSER SÉCURISÉ =====
function getCurrentUser() {
  const storedUser = localStorage.getItem("currentuser");
  if (!storedUser || storedUser === "undefined" || storedUser === "null") return null;
  try {
    return JSON.parse(storedUser);
  } catch (err) {
    console.error("Erreur parsing currentuser:", err);
    return null;
  }
}

const currentuser = getCurrentUser();
const token =localStorage.getItem("token");

// ===== ACCOUNT ICON CLICK =====
const account = document.getElementById("account");
const username = document.getElementById("username");

if (account) {
  account.addEventListener("click", () => {
    
    if (currentuser) {
      window.location.href = "../view/dashboard.html";
    } else {
      window.location.href = "../view/login.html";
    }
  });
}

// ===== DISPLAY USERNAME IF LOGGED IN =====
if (username) {
  username.innerText = currentuser ? currentuser.name || currentuser.email : "Invité";
}

// ===== CART ICON CLICK =====
const cart = document.getElementById("cart");
if (cart) {
  cart.addEventListener("click", () => {
    window.location.href = "../view/cart.html";
  });
}

// ===== CART COUNTER =====
function updateCartCount(cartd = null) {
   const cartCount = document.getElementById("cart-count");
    if (!cartCount) return;

     const currentuser = getCurrentUser(); // on récupère l'utilisateur actuel

     let cart =[];
     if (currentuser){
  cart =cartd || JSON.parse(localStorage.getItem("cart")) || [];
     }else{
      // Si pas connecté, afficher 0
        cart = [];
     }
  cartCount.innerText = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
}
updateCartCount();


// ===== SEARCH BAR TOGGLE =====
const searchIcon = document.getElementById("search");
const searchBar = document.getElementById("search-bar");

if (searchIcon && searchBar) {
  searchIcon.addEventListener("click", () => {
    searchBar.style.display = searchBar.style.display === "block" ? "none" : "block";
    setTimeout(() => searchBar.focus(), 0);
  });

  searchBar.addEventListener("keyup", async (e) => {
    if (e.key === "Enter") {// si user tap entrer on lance la recherche
   
      const query = searchBar.value.trim().toLowerCase();
      if (!query) return;// si le champ et vide on arrete
try{
  const resp=await fetch("http://localhost:3000/products");//recuperer la liste des produits
  if (!resp.ok) throw new Error("Impossible de récupérer les produits");
   const products = await resp.json();// json ---> tab d'objets js

          const filtered = products.filter(p => p.name.toLowerCase().includes(query));// on garde que les produits dont le nom contient la recherche
            const productsSection = document.querySelector(".products-section");
             console.log("productsSection:", productsSection);
            if(!productsSection) return;
    
           productsSection.innerHTML = "";
            filtered.forEach(product => {
        const div = document.createElement("div");
        div.classList.add("product");
         div.setAttribute("data-category", product.category);

        div.onclick = () => goToCategory(product.category);
        div.innerHTML = `
          <img src="../../assets/${product.image}" alt="${product.name}">
          <div class="product-name">${product.name}</div>
          <div class="product-price">${product.price} DH</div>
        `;
        productsSection.appendChild(div);
      });
}catch(err){
  console.error(err);
      }
    }    
  });
}
//Quand l’utilisateur clique ailleurs → cacher la barre
document.addEventListener("click", (e) => {

  if (!searchBar || !searchIcon) return; // 🔥 correction

  if (!searchBar.contains(e.target) && !searchIcon.contains(e.target)) {
    searchBar.style.display = "none";
  }

});



// ===== REDIRECTION SUR LES CATEGORIES EXISTANTES DE L'HTML =====
document.querySelectorAll(".product").forEach(div => {
  div.addEventListener("click", () => {
    const category = div.getAttribute("data-category");
    if (category) goToCategory(category);
  });
});




