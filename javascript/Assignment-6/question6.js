// Fake Store API product fetch. Needs internet and Node 18+ or a modern browser.
async function fetchProducts() {
  try {
    const response = await fetch("https://fakestoreapi.com/products");
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const products = await response.json();
    products.forEach(product => {
      console.log(`Product: ${product.title}`);
      console.log(`Price: $${product.price}`);
      console.log(`Image: ${product.image}`);
      console.log("------------------------------");
    });
  } catch (error) {
    console.error("Failed to load products. Please try again.", error.message);
  }
}
fetchProducts();
// Optional browser bonus: add a <div id="productContainer"></div> to HTML,
// then create card elements with document.createElement() and appendChild().
