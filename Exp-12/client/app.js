// This small frontend uses Fetch API to communicate with the Express backend.
// When deployed, change API_URL to your backend's public URL.
const API_URL = "http://localhost:5000/api/tasks";
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const statusText = document.getElementById("status");

async function loadTasks() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Could not load tasks.");
    const tasks = await response.json();
    taskList.innerHTML = "";

    tasks.forEach(task => {
      const item = document.createElement("li");
      const title = document.createElement("span");
      title.textContent = task.title + (task.completed ? " (Completed)" : "");

      const completeButton = document.createElement("button");
      completeButton.textContent = task.completed ? "Undo" : "Complete";
      completeButton.addEventListener("click", () => updateTask(task, !task.completed));

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      deleteButton.className = "delete";
      deleteButton.addEventListener("click", () => deleteTask(task._id));

      item.append(title, completeButton, deleteButton);
      taskList.appendChild(item);
    });
    statusText.textContent = "";
  } catch (error) {
    statusText.textContent = error.message + " Start the backend server first.";
  }
}

async function updateTask(task, completed) {
  await fetch(API_URL + "/" + task._id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: task.title, completed })
  });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(API_URL + "/" + id, { method: "DELETE" });
  loadTasks();
}

taskForm.addEventListener("submit", async event => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  if (response.ok) {
    taskInput.value = "";
    loadTasks();
  } else {
    statusText.textContent = "Could not add task.";
  }
});

loadTasks();