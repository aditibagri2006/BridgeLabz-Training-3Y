// Open a larger preview; stopPropagation prevents inside clicks closing the modal.
const gallery = document.getElementById("imageGallery");
const modal = document.getElementById("imageModal");
const modalContent = document.getElementById("modalContent");
const preview = document.getElementById("modalImage");
gallery.addEventListener("click", event => {
  const image = event.target.closest("img");
  if (!image) return;
  preview.src = image.src; preview.alt = image.alt;
  modal.classList.add("open");
});
modalContent.addEventListener("click", event => event.stopPropagation());
modal.addEventListener("click", () => { modal.classList.remove("open"); preview.src = ""; });
document.addEventListener("keydown", event => { if (event.key === "Escape" && modal.classList.contains("open")) modal.click(); });
