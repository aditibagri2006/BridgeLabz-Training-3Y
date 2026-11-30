// Promise-based replacement for the old callback-based fetchBugs().
function getBugs() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const apiFailed = Math.random() < 0.25;
      if (apiFailed) reject(new Error("Bug tracking API is unavailable."));
      else resolve(["UI glitch", "API timeout", "Login failure"]);
    }, 1000);
  });
}
getBugs()
  .then(bugs => {
    console.log("Bugs fetched successfully:");
    console.table(bugs.map((description, index) => ({ "Bug Number": index + 1, "Bug Description": description })));
  })
  .catch(error => console.error("Could not fetch bugs:", error.message));
