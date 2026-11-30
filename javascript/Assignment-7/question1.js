// Event delegation handles Edit/Delete clicks from the parent UL.
const productInput = document.getElementById("productInput");
const addButton = document.getElementById("addProduct");
const productList = document.getElementById("productList");
const message = document.getElementById("productMessage");
let activeEdit = null;

function saveEdit() {
  if (!activeEdit) return;
  const { input, nameSpan } = activeEdit;
  if (input.value.trim()) nameSpan.textContent = input.value.trim();
  input.replaceWith(nameSpan);
  activeEdit = null;
}
addButton.addEventListener("click", () => {
  const name = productInput.value.trim();
  if (!name) { message.textContent = "Please enter a product name."; return; }
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.className = "product-name"; span.textContent = name;
  const edit = document.createElement("button");
  edit.textContent = "Edit"; edit.dataset.action = "edit";
  const remove = document.createElement("button");
  remove.textContent = "Delete"; remove.dataset.action = "delete"; remove.className = "danger";
  li.append(span, edit, remove); productList.appendChild(li);
  productInput.value = ""; message.textContent = "Product added.";
});
productInput.addEventListener("keydown", e => { if (e.key === "Enter") addButton.click(); });
productList.addEventListener("click", e => {
  const button = e.target.closest("button[data-action]");
  if (!button) return;
  const li = button.closest("li");
  if (button.dataset.action === "delete") {
    if (activeEdit && activeEdit.input.closest("li") === li) activeEdit = null;
    li.remove(); return;
  }
  if (activeEdit) saveEdit();
  const span = li.querySelector(".product-name");
  const input = document.createElement("input");
  input.value = span.textContent; span.replaceWith(input);
  activeEdit = { input, nameSpan: span }; input.focus(); input.select();
});
document.addEventListener("click", e => {
  if (activeEdit && !activeEdit.input.closest("li").contains(e.target)) saveEdit();
});
productList.addEventListener("keydown", e => {
  if (e.target.matches("input") && e.key === "Enter") saveEdit();
  if (e.target.matches("input") && e.key === "Escape" && activeEdit) {
    activeEdit.input.replaceWith(activeEdit.nameSpan); activeEdit = null;
  }
});
