const productsDiv = document.getElementById("products");

getProducts().then(products => {
    products.forEach(p => {
        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <img src="${p.image}">
            <h3>${p.title}</h3>
            <p>$${p.price}</p>
            <a href="product.html?id=${p.id}">View</a>
        `;

        productsDiv.appendChild(div);
    });
});
