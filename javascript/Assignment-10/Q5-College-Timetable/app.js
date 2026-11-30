// Q5: Fetch timetable for the selected weekday and render the returned classes.
const API_URL = "http://localhost:3005/timetable";
const daySelect = document.getElementById("daySelect");
const results = document.getElementById("timetableResults");
const message = document.getElementById("timetableMessage");

async function loadTimetable() {
  const selectedDay = daySelect.value;
  message.textContent = "Loading timetable...";
  results.replaceChildren();
  try {
    const response = await fetch(`${API_URL}?day=${encodeURIComponent(selectedDay)}`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const classes = await response.json();
    if (classes.length === 0) {
      message.textContent = "No classes today.";
      return;
    }
    message.textContent = "";
    const table = document.createElement("table");
    table.innerHTML = "<thead><tr><th>Subject</th><th>Faculty</th><th>Time</th></tr></thead>";
    const body = document.createElement("tbody");
    classes.forEach(classItem => {
      const row = document.createElement("tr");
      [classItem.subject, classItem.faculty, classItem.time].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      body.appendChild(row);
    });
    table.appendChild(body);
    results.appendChild(table);
  } catch (error) {
    message.textContent = "Unable to load timetable. Check JSON Server.";
    console.error(error);
  }
}
daySelect.addEventListener("change", loadTimetable);
loadTimetable();
