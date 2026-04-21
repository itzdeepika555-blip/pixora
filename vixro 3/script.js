let products = [
    {id:1, name:"Nike Shoes", price:2000, category:"shoes", img:"https://picsum.photos/200?1"},
    {id:2, name:"Adidas Shoes", price:2500, category:"shoes", img:"https://picsum.photos/200?2"},
    {id:3, name:"T-Shirt", price:800, category:"fashion", img:"https://picsum.photos/200?3"},
    {id:4, name:"Jeans", price:1500, category:"fashion", img:"https://picsum.photos/200?4"},
    {id:5, name:"Mobile", price:12000, category:"electronics", img:"https://picsum.photos/200?5"},
    {id:6, name:"Headphones", price:2000, category:"electronics", img:"https://picsum.photos/200?6"},
    {id:7, name:"Watch", price:3000, category:"fashion", img:"https://picsum.photos/200?7"},
    {id:8, name:"Laptop", price:50000, category:"electronics", img:"https://picsum.photos/200?8"}
];

let cart = 0;

function displayProducts(list) {
    let container = document.getElementById("products");
    if (!container) return;

    container.innerHTML = "";

    list.forEach(p => {
        container.innerHTML += `
        <div class="card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="viewProduct(${p.id})">View</button>
            <button onclick="addToCart()">Add</button>
        </div>`;
    });
}

function filterCategory(cat) {
    if (cat === "all") displayProducts(products);
    else displayProducts(products.filter(p => p.category === cat));
}

function searchProduct() {
    let val = document.getElementById("search").value.toLowerCase();
    let filtered = products.filter(p => p.name.toLowerCase().includes(val));
    displayProducts(filtered);
}

function addToCart() {
    cart++;
    document.getElementById("cart-count").innerText = cart;
}

function viewProduct(id) {
    localStorage.setItem("productId", id);
    window.location.href = "product.html";
}

/* PRODUCT PAGE */

let qty = 1;

function changeQty(val) {
    qty += val;
    if (qty < 1) qty = 1;
    document.getElementById("qty").innerText = qty;
}

function addToCartDetail() {
    alert("Added to cart: " + qty + " items");
}

function loadProductDetail() {
    let id = localStorage.getItem("productId");
    let product = products.find(p => p.id == id);

    if (product) {
        document.getElementById("product-detail").innerHTML = `
            <h2>${product.name}</h2>
            <img src="${product.img}" width="200">
            <p>Price: ₹${product.price}</p>
        `;
    }
}

loadProductDetail();
displayProducts(products);