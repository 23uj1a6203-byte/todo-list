let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Save data
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Show tasks
function showTasks() {
  taskList.innerHTML = "";

  let filtered = tasks.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  filtered.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span onclick="toggleTask(${index})"
        style="text-decoration:${task.completed ? 'line-through' : 'none'}">
        ${task.text}
      </span>

      <button onclick="editTask(${index})">Edit</button>
      <button onclick="deleteTask(${index})">Delete</button>
    `;

    taskList.appendChild(li);
  });
}

// Add task
document.getElementById("addBtn").onclick = () => {
  let text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ text, completed: false });

  taskInput.value = "";
  save();
  showTasks();
};

// Toggle complete
function toggleTask(i) {
  tasks[i].completed = !tasks[i].completed;
  save();
  showTasks();
}

// Delete task
function deleteTask(i) {
  tasks.splice(i, 1);
  save();
  showTasks();
}

// Edit task
function editTask(i) {
  let newText = prompt("Edit task:", tasks[i].text);
  if (newText) {
    tasks[i].text = newText;
    save();
    showTasks();
  }
}

// Filter
function setFilter(f) {
  filter = f;
  showTasks();
}

// Load
showTasks();