// Promise chaining: each coffee step takes 1–2 seconds and can randomly fail.
function coffeeStep(name, message) {
  return new Promise((resolve, reject) => {
    console.log(`${name}...`);
    const delay = 1000 + Math.floor(Math.random() * 1000);
    setTimeout(() => Math.random() < 0.15 ? reject(new Error(`${name} failed`)) : (console.log(message), resolve()), delay);
  });
}
coffeeStep("Boiling water", "Water is boiling.")
  .then(() => coffeeStep("Brewing coffee", "Coffee is brewing."))
  .then(() => coffeeStep("Pouring coffee", "Coffee poured into the cup."))
  .then(() => console.log("Coffee ready for the team!"))
  .catch(error => console.error("Coffee process error:", error.message));
