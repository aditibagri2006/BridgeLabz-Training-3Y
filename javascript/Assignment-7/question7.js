// clientX/clientY are viewport coordinates; marker position is relative to the box.
const box = document.getElementById("mouseBox");
const output = document.getElementById("coordinates");
box.addEventListener("mousemove", event => {
  output.textContent = `clientX: ${event.clientX}, clientY: ${event.clientY}`;
});
box.addEventListener("dblclick", event => {
  const rect = box.getBoundingClientRect();
  const dot = document.createElement("span");
  dot.className = "dot";
  dot.style.left = `${event.clientX - rect.left}px`;
  dot.style.top = `${event.clientY - rect.top}px`;
  box.appendChild(dot);
});
