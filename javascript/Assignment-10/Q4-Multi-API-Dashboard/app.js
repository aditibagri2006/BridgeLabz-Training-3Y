// Q4: Fetch all resources concurrently with Promise.all().
const API_BASE = "http://localhost:3004";
async function loadDashboard() {
  const targets = [
    ["users", `${API_BASE}/users`],
    ["orders", `${API_BASE}/orders`],
    ["products", `${API_BASE}/products`]
  ];
  try {
    const responses = await Promise.all(targets.map(([, url]) => fetch(url)));
    if (responses.some(response => !response.ok)) throw new Error("One or more API requests failed.");
    const datasets = await Promise.all(responses.map(response => response.json()));
    targets.forEach(([id], index) => {
      const element = document.getElementById(id);
      element.textContent = datasets[index].length;
      element.classList.remove("skeleton");
    });
  } catch (error) {
    document.getElementById("warning").textContent = "Some data could not be loaded.";
    console.error(error);
    // Replace any remaining loading placeholders with a visible unavailable state.
    ["users", "orders", "products"].forEach(id => {
      const element = document.getElementById(id);
      if (element.classList.contains("skeleton")) element.textContent = "Unavailable";
      element.classList.remove("skeleton");
    });
  }
}
loadDashboard();
