// Q2: XMLHttpRequest GET and PATCH with optimistic UI update + rollback.
const API_URL = "http://localhost:3002/employees";
const employeeList = document.getElementById("employeeList");
const errorBox = document.getElementById("error");

function loadEmployees() {
  const request = new XMLHttpRequest();
  request.open("GET", API_URL);
  request.onload = () => {
    if (request.status >= 200 && request.status < 300) {
      renderEmployees(JSON.parse(request.responseText));
    } else errorBox.textContent = "Failed to load employees.";
  };
  request.onerror = () => errorBox.textContent = "Network error while loading employees.";
  request.send();
}

function renderEmployees(employees) {
  employeeList.replaceChildren();
  employees.forEach(employee => {
    const row = document.createElement("div");
    row.className = "employee-row";
    const name = document.createElement("strong");
    name.textContent = employee.name;
    const status = document.createElement("span");
    status.className = `status ${employee.status}`;
    status.textContent = employee.status;
    const button = document.createElement("button");
    button.textContent = employee.status === "active" ? "Set Inactive" : "Set Active";
    button.addEventListener("click", () => toggleStatus(employee, status, button));
    row.append(name, status, button);
    employeeList.append(row);
  });
}

function toggleStatus(employee, statusElement, button) {
  errorBox.textContent = "";
  const oldStatus = employee.status;
  const newStatus = oldStatus === "active" ? "inactive" : "active";

  // Optimistically update the interface before the server replies.
  employee.status = newStatus;
  statusElement.textContent = newStatus;
  statusElement.className = `status ${newStatus}`;
  button.textContent = newStatus === "active" ? "Set Inactive" : "Set Active";
  button.disabled = true;

  const request = new XMLHttpRequest();
  request.open("PATCH", `${API_URL}/${employee.id}`);
  request.setRequestHeader("Content-Type", "application/json");
  request.onload = () => {
    button.disabled = false;
    if (request.status < 200 || request.status >= 300) {
      employee.status = oldStatus;
      statusElement.textContent = oldStatus;
      statusElement.className = `status ${oldStatus}`;
      button.textContent = oldStatus === "active" ? "Set Inactive" : "Set Active";
      errorBox.textContent = "Update failed. Previous status restored.";
    }
  };
  request.onerror = () => {
    button.disabled = false;
    employee.status = oldStatus;
    statusElement.textContent = oldStatus;
    statusElement.className = `status ${oldStatus}`;
    button.textContent = oldStatus === "active" ? "Set Inactive" : "Set Active";
    errorBox.textContent = "Network error. Previous status restored.";
  };
  request.send(JSON.stringify({ status: newStatus }));
}
loadEmployees();
