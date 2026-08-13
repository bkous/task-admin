(() => {
  const STORAGE_KEY = "tasks";
  const MAX_TITLE_LENGTH = 200;

  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const errorMessage = document.getElementById("error-message");
  const taskList = document.getElementById("task-list");
  const emptyMessage = document.getElementById("empty-message");

  function loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw === null) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function generateId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `task-${Date.now()}-${Math.floor(Math.random() * 1e6)}`;
  }

  function createTask(title) {
    return {
      id: generateId(),
      title,
      createdAt: new Date().toISOString(),
    };
  }

  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
  }

  function hideError() {
    errorMessage.textContent = "";
    errorMessage.hidden = true;
  }

  function deleteTask(id) {
    const tasks = loadTasks().filter((task) => task.id !== id);
    saveTasks(tasks);
    renderTasks();
  }

  function renderTasks() {
    const tasks = loadTasks();
    taskList.replaceChildren();

    for (const task of tasks) {
      const li = document.createElement("li");
      li.dataset.id = task.id;

      const title = document.createElement("span");
      title.className = "task-title";
      title.textContent = task.title;

      const date = document.createElement("span");
      date.className = "task-date";
      date.textContent = new Date(task.createdAt).toLocaleDateString();

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "task-delete";
      deleteButton.textContent = "Delete";
      deleteButton.setAttribute("aria-label", `Delete task "${task.title}"`);
      deleteButton.addEventListener("click", () => deleteTask(task.id));

      li.append(title, date, deleteButton);
      taskList.append(li);
    }

    emptyMessage.hidden = tasks.length > 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    hideError();

    const title = input.value.trim();

    if (title.length === 0) {
      showError("Task title cannot be empty.");
      input.focus();
      return;
    }

    if (title.length > MAX_TITLE_LENGTH) {
      showError(`Task title must be ${MAX_TITLE_LENGTH} characters or fewer.`);
      input.focus();
      return;
    }

    const tasks = loadTasks();
    tasks.push(createTask(title));
    saveTasks(tasks);

    input.value = "";
    input.focus();
    renderTasks();
  }

  form.addEventListener("submit", handleSubmit);
  renderTasks();
})();
