// Synchronous code runs first; then the microtask queue; then macrotasks.
console.log("Start");
setTimeout(() => console.log("setTimeout callback (macrotask)"), 0);
Promise.resolve().then(() => console.log("Promise callback (microtask)"));
console.log("Synchronous log");
console.log("End");
// Expected: Start, Synchronous log, End, Promise callback, setTimeout callback.
// Promise.then callbacks are microtasks and are drained before the next timer task.
