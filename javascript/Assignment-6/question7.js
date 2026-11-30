// allSettled waits for every module, whether fulfilled or rejected.
function moduleLoad(message, delay) {
  return new Promise((resolve, reject) => setTimeout(() => {
    Math.random() < 0.3 ? reject(new Error(`${message} failed`)) : resolve(message);
  }, delay));
}
const loadProfile = () => moduleLoad("Profile Loaded", 2000);
const loadPosts = () => moduleLoad("Posts Loaded", 1500);
const loadMessages = () => moduleLoad("Messages Loaded", 1000);
async function loadDashboard() {
  const startTime = Date.now();
  const results = await Promise.allSettled([loadProfile(), loadPosts(), loadMessages()]);
  const names = ["Profile", "Posts", "Messages"];
  results.forEach((result, index) => {
    if (result.status === "fulfilled") console.log(`${names[index]}: Success – ${result.value}`);
    else console.error(`${names[index]}: Failed – ${result.reason.message}`);
  });
  console.log(`Total time taken: ${Date.now() - startTime} ms`);
}
loadDashboard();
