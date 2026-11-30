// First implementation: nested callbacks (callback hell).
function callbackStage(name, callback) {
  setTimeout(() => { console.log(name); callback(); }, 1000);
}
function runCallbackPipeline() {
  console.log("Callback pipeline started");
  callbackStage("Design completed", () =>
    callbackStage("Build completed", () =>
      callbackStage("Tests passed", () =>
        callbackStage("Deployment completed", () =>
          callbackStage("Celebration time!", () => {
            console.log("Callback pipeline finished.\\n");
            runAsyncPipeline();
          })
        )
      )
    )
  );
}
// Promise-based stage used by the async/await version.
function promiseStage(name) {
  return new Promise(resolve => setTimeout(() => { console.log(name); resolve(); }, 1000));
}
async function runAsyncPipeline() {
  console.log("Async/await pipeline started");
  // await makes the sequence readable without deeply nested callbacks.
  // It pauses this async function, not the entire JavaScript thread.
  await promiseStage("Design completed");
  await promiseStage("Build completed");
  await promiseStage("Tests passed");
  await promiseStage("Deployment completed");
  await promiseStage("Celebration time!");
  console.log("Async/await pipeline finished.");
}
// async/await keeps sequential asynchronous logic linear and simplifies try/catch.
runCallbackPipeline();
