// Each delivery stage is a Promise with a random 1–2 second delay and possible failure.
function deliveryStep(stageName, successMessage) {
  return new Promise((resolve, reject) => {
    const delay = 1000 + Math.floor(Math.random() * 1000);
    console.log(`${stageName}: in progress...`);
    setTimeout(() => Math.random() < 0.15
      ? reject(new Error(`${stageName} failed`))
      : resolve(successMessage), delay);
  });
}
async function runPipeline() {
  console.log("Start Pipeline");
  try {
    console.log(await deliveryStep("takeOrder", "Step 1: Order taken"));
    console.log(await deliveryStep("prepare", "Step 2: Food prepared"));
    console.log(await deliveryStep("pack", "Step 3: Package ready"));
    console.log(await deliveryStep("dispatch", "Step 4: Out for delivery"));
    console.log(await deliveryStep("deliver", "Delivery completed!"));
  } catch (error) {
    console.error("Pipeline failed!", error.message);
  }
}
// await pauses this async function until its Promise settles, not the JS thread.
// setTimeout callbacks are tasks; resuming an await continuation uses a microtask.
runPipeline();
