// Filter all student columns in real time, ignoring letter case.
const search = document.getElementById("studentSearch");
const rows = [...document.querySelectorAll("#studentRows tr")];
const noResults = document.getElementById("noResults");
search.addEventListener("input", () => {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  rows.forEach(row => {
    const matches = row.textContent.toLowerCase().includes(query);
    row.hidden = !matches;
    if (matches) count++;
  });
  noResults.hidden = count !== 0;
});
