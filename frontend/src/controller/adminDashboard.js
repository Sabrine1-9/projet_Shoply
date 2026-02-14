let currentAction = 'list';

function showSection(section) {
  const sections = ['add', 'modify', 'delete', 'list'];
  sections.forEach(s => {
    const el = document.getElementById(`section-${s}`);
    if(el) el.style.display = s === section ? 'block' : 'none';
  });

  currentAction = section;

  document.querySelectorAll('.nav-tabs li').forEach(li => li.classList.remove('active'));
  document.querySelector(`.nav-tabs li[onclick="showSection('${section}')"]`).classList.add('active');

  if(section === 'list') loadProducts();
}

// ========== CRUD ==========

// Ajouter produit
async function addProduct() {
  const product = {
    name: document.getElementById('add-name').value,
    price: Number(document.getElementById('add-price').value),
    description: document.getElementById('add-description').value,
    image: document.getElementById('add-image').value,
    category: document.getElementById('add-category').value
  };

  await fetch("http://localhost:3000/products/bulk", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify([product])
  });

  alert("Produit ajouté !");
  showSection('list');
}

// Modifier produit
async function modifyProduct() {
  const id = document.getElementById('modify-id').value;
  if(!id) return alert("Entrez un ID !");

  const product = {
    name: document.getElementById('modify-name').value,
    price: Number(document.getElementById('modify-price').value),
    description: document.getElementById('modify-description').value,
    image: document.getElementById('modify-image').value,
    category: document.getElementById('modify-category').value
  };

  await fetch(`http://localhost:3000/products/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });

  alert("Produit modifié !");
  showSection('list');
}

// Supprimer produit
async function deleteProduct() {
  const id = document.getElementById('delete-id').value;
  if(!id) return alert("Entrez un ID !");

  if(!confirm("Supprimer ce produit ?")) return;

  await fetch(`http://localhost:3000/products/${id}`, { method: "DELETE" });
  alert("Produit supprimé !");
  showSection('list');
}

// Liste produits
async function loadProducts() {
  const res = await fetch("http://localhost:3000/products");
  const products = await res.json();

  const container = document.getElementById('products');
  container.innerHTML = "";

  products.forEach(product => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <p class="price">$${product.price}</p>
        <p>Catégorie: ${product.category}</p>
        <div class="actions">
          <button class="edit" onclick="editProduct(${product.id})">Modifier</button>
          <button class="delete" onclick="deleteProductById(${product.id})">Supprimer</button>
        </div>
      </div>
    `;
  });
}

// Modifier directement depuis la carte
async function editProduct(id) {
  const newPrice = prompt("Nouveau prix :");
  if(!newPrice) return;
  await fetch(`http://localhost:3000/products/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ price: Number(newPrice) })
  });
  showSection('list');
}

// Supprimer directement depuis la carte
async function deleteProductById(id) {
  if(!confirm("Supprimer ce produit ?")) return;
  await fetch(`http://localhost:3000/products/${id}`, { method: "DELETE" });
  showSection('list');
}
