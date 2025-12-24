const API_URL = "https://fakestoreapi.com";

//products pagestvis, yvela ro wamoighos
async function getProducts() {
    const res = await fetch(`${API_URL}/products`);
    return res.json();
}

//konkretuli productis infos wamosaghebad, product details pageze da cartshi foto ro mqondes
async function getProduct(id) {
    const res = await fetch(`${API_URL}/products/${id}`);
    return res.json();
}
