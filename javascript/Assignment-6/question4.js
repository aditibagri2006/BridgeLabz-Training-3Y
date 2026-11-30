// Start both deployments concurrently. Promise.race reports the first settlement;
// Promise.all succeeds only when both succeed.
function deploy(server, delay) {
  return new Promise((resolve, reject) => {
    console.log(`${server}: deployment started.`);
    setTimeout(() => Math.random() < 0.2
      ? reject(new Error(`${server} deployment failed.`))
      : resolve(`${server} deployment completed`), delay);
  });
}
const servers = [deploy("Server A", 2000), deploy("Server B", 3000)];
Promise.race(servers.map(p => p.then(
  value => ({ ok: true, value }),
  error => ({ ok: false, error })
))).then(result => {
  if (result.ok) console.log("Fastest response:", result.value);
  else console.error("Fastest response was a failure:", result.error.message);
});
Promise.all(servers)
  .then(() => console.log("Deployment completed for all servers"))
  .catch(error => console.error("Deployment error:", error.message));
