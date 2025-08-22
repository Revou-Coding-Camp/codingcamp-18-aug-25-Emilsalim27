let listTodo = [];
let editIndex = -1;
let currentFilter = "all";

function validateForm() {
  const taskinput = document.getElementById("task-input");
  const duedateinput = document.getElementById("due-date-input");

  if (taskinput.value === '' || duedateinput.value === '') {
    alert("Please enter a task & due date.");
  } else {
    if (editIndex === -1) {
      addTodo(taskinput.value, duedateinput.value);
    } else {
      updateTodo(taskinput.value, duedateinput.value);
    }
    taskinput.value = "";
    duedateinput.value = "";
    document.getElementById("submit-btn").textContent = "Add Task";
    editIndex = -1;
  }
}

function addTodo(task, dueDate) {
  listTodo.push({ task, dueDate, done: false });
  renderTodo();
  saveTodos();
  showToast("✅ Task added!");
}

function updateTodo(task, dueDate) {
  listTodo[editIndex] = { task, dueDate, done: false };
  renderTodo();
  saveTodos();
  showToast("✏️ Task updated!");
}

function deleteTodo(index) {
  listTodo.splice(index, 1);
  renderTodo();
  saveTodos();
  showToast("🗑️ Task deleted!");
}

function toggleDone(index) {
  listTodo[index].done = !listTodo[index].done;
  renderTodo();
  saveTodos();
  showToast(listTodo[index].done ? "🎉 Task completed!" : "↩️ Task marked undone");
}

function editTodo(index) {
  const todo = listTodo[index];
  document.getElementById("task-input").value = todo.task;
  document.getElementById("due-date-input").value = todo.dueDate;
  document.getElementById("submit-btn").textContent = "Update Task";
  editIndex = index;
}

function renderTodo() {
  const todoList = document.getElementById("todo-list");
  const searchValue = document.getElementById("search-input").value.toLowerCase();
  const sortValue = document.getElementById("sort-select").value;

  todoList.innerHTML = "";

  let filteredTodos = listTodo.filter(todo => {
    if (currentFilter === "done" && !todo.done) return false;
    if (currentFilter === "not-done" && todo.done) return false;
    if (!todo.task.toLowerCase().includes(searchValue)) return false;
    return true;
  });

  if (sortValue === "asc") {
    filteredTodos.sort((a, b) => a.task.localeCompare(b.task));
  } else if (sortValue === "desc") {
    filteredTodos.sort((a, b) => b.task.localeCompare(a.task));
  } else if (sortValue === "date") {
    filteredTodos.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }

  filteredTodos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = todo.done ? "done" : "";
    li.innerHTML = `
      ${todo.task} - <small>${todo.dueDate}</small>
      <div>
        <button class="btn done" onclick="toggleDone(${index})">${todo.done ? "Undo" : "Done"}</button>
        <button class="btn edit" onclick="editTodo(${index})">Edit</button>
        <button class="btn delete" onclick="deleteTodo(${index})">Delete</button>
      </div>
    `;
    todoList.appendChild(li);
  });
}

function filterTodos(type) {
  currentFilter = type;
  renderTodo();
}

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(listTodo));
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    document.getElementById("darkmode-btn").textContent = "☀️ Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    document.getElementById("darkmode-btn").textContent = "🌙 Dark Mode";
  }
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 100);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

window.onload = () => {
  const savedTodos = localStorage.getItem("todos");
  if (savedTodos) {
    listTodo = JSON.parse(savedTodos);
    renderTodo();
  }

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    document.getElementById("darkmode-btn").textContent = "☀️ Light Mode";
  }
};
