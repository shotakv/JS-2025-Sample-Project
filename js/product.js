const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const productDiv = document.getElementById("product");

getProduct(id).then(p => {
    productDiv.innerHTML = `
        <img src="${p.image}" style="width:200px">
        <h2>${p.title}</h2>
        <p>${p.description}</p>
        <h3>$${p.price}</h3>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
});

function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);// vamateb cart arrayshi product ids ro mere roca cart pages gaxsnis user wamovigho product details ID sashualebit
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}
