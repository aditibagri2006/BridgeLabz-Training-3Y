// Retry an order submission up to three times.
function submitOrder() {
  return new Promise((resolve, reject) => setTimeout(() => {
    Math.random() < 0.5 ? resolve("Order submitted") : reject(new Error("Temporary submission failure"));
  }, 500));
}
async function processOrder() {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      await submitOrder();
      console.log(`Attempt ${attempt}: Success`);
      return;
    } catch (error) {
      console.log(`Attempt ${attempt}: Failed – ${error.message}`);
    }
  }
  throw new Error("Order could not be processed");
}
processOrder()
  .then(() => console.log("Order process finished."))
  .catch(error => console.error("Final order error:", error.message));
