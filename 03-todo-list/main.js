const formElement = document.querySelector("[data-js-form]");
const inputElement = document.querySelector("[data-js-input]");
const tasksElement = document.querySelector("[data-js-tasks]");
const tasksListElement = tasksElement.firstElementChild;
const filtersElement = document.querySelector("[data-js-filters]");
const progressElement = document.querySelector("[data-js-progress]");
const deleteCompletedTasksButtonElement = document.querySelector(
  "[data-js-delete-completed-tasks]",
);

let tasks = [];
let previousTaskId = 0;
let editingTaskId = null;
let currentFilter = "all";

function saveTasks() {
  const tasksJSON = JSON.stringify(tasks);
  localStorage.setItem("tasks", tasksJSON);
}

function loadTasks() {
  try {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    tasks = Array.isArray(savedTasks) ? savedTasks : [];
    previousTaskId =
      tasks.reduce((maxId, task) => Math.max(maxId, task.id), -1) + 1;
  } catch {
    tasks = [];
  }
}

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  if (inputElement.value.trim() === "") return;
  tasks.push({
    id: previousTaskId++,
    name: inputElement.value,
    completed: false,
  });
  inputElement.value = "";
  updateTasks();
});

tasksListElement.addEventListener("change", (event) => {
  const checkboxElement = event.target;
  if (checkboxElement.type !== "checkbox") return;
  const task = tasks.find(
    (task) => task.id === Number(checkboxElement.dataset.jsTaskId),
  );
  if (!task) return;
  task.completed = checkboxElement.checked;
  updateTasks();
});

tasksListElement.addEventListener("click", (event) => {
  const deleteButtonElement = event.target.closest("[data-js-delete-button]");
  if (!deleteButtonElement) return;
  tasks = tasks.filter(
    (task) => task.id !== Number(deleteButtonElement.dataset.jsDeleteButton),
  );
  updateTasks();
});

tasksListElement.addEventListener("click", (event) => {
  const editButtonElement = event.target.closest("[data-js-edit-button]");
  if (!editButtonElement) return;
  editingTaskId = Number(editButtonElement.dataset.jsEditButton);
  updateTasks();
});

tasksListElement.addEventListener("click", (event) => {
  const saveButtonElement = event.target.closest("[data-js-save-button]");
  if (!saveButtonElement) return;
  const taskElement = saveButtonElement.closest("[data-js-task-item]");
  const inputElement = taskElement.querySelector("[data-js-task-text]");
  if (inputElement.value.trim() === "") return;
  const task = tasks.find(
    (task) => task.id === Number(saveButtonElement.dataset.jsSaveButton),
  );
  if (!task) return;
  task.name = inputElement.value;
  editingTaskId = null;
  updateTasks();
});

tasksListElement.addEventListener("click", (event) => {
  const cancelButtonElement = event.target.closest("[data-js-cancel-button]");
  if (!cancelButtonElement) return;
  editingTaskId = null;
  updateTasks();
});

filtersElement.addEventListener("click", (event) => {
  const filterButtonElement = event.target.closest("[data-js-filter-button]");
  if (!filterButtonElement) return;
  filtersElement
    .querySelectorAll("[data-js-filter-button]")
    .forEach((filterButtonElement) => {
      filterButtonElement.classList.remove("is-active");
    });
  filterButtonElement.classList.add("is-active");
  currentFilter = filterButtonElement.dataset.jsFilterButton;
  editingTaskId = null;
  updateTasks();
});

deleteCompletedTasksButtonElement.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);
  if (!tasks.some((task) => task.id === editingTaskId)) {
    editingTaskId = null;
  }
  updateTasks();
});

function updateProgress() {
  const tasksCompletedCount = tasks.filter((task) => task.completed).length;
  const allTasksCount = tasks.length;
  const percentageOfCompletedTasks =
    tasks.length === 0 ? 0 : (tasksCompletedCount / allTasksCount) * 100;
  progressElement.textContent = `Выполнено ${tasksCompletedCount} из ${allTasksCount} задач`;

  progressElement.style.setProperty(
    "--progress",
    `${percentageOfCompletedTasks}%`,
  );
}

function updateTasks() {
  renderTasks(
    tasks.filter((task) => {
      if (currentFilter === "all") {
        return true;
      }
      if (currentFilter === "active") {
        return task.completed === false;
      }
      if (currentFilter === "completed") {
        return task.completed === true;
      }
    }),
  );
  updateProgress();
  deleteCompletedTasksButtonElement.disabled = !tasks.some(
    (task) => task.completed,
  );
  saveTasks();
}

function renderTasks(tasks) {
  if (tasks.length === 0) {
    tasksListElement.textContent = "Пусто — можно выдохнуть";
    return;
  }
  tasksListElement.textContent = "";
  tasks.forEach((task) => {
    const isEditing = task.id === editingTaskId;
    tasksListElement.insertAdjacentHTML(
      "beforeend",
      `
        <li class="tasks__item" data-js-task-item>
          <input
            class="tasks__item-checkbox"
            type="checkbox"
            name="task${task.id}"
            id="task${task.id}"
            data-js-task-id="${task.id}"
            ${task.completed ? "checked" : ""}
          />
          ${
            isEditing
              ? "<input class='tasks__item-text' name='task-edit' data-js-task-text />"
              : `<label class="tasks__item-label" for="task${task.id}" data-js-task-label>
                  <span class='tasks__item-text' data-js-task-text></span>
                </label>`
          }
          ${
            isEditing
              ? `
              <button
                class="tasks__item-button"
                aria-label="Сохранить отредактированную задачу"
                data-js-save-button="${task.id}"
              >
                ✅
              </button>
              <button
                class="tasks__item-button"
                aria-label="Отменить редактирование задачи"
                data-js-cancel-button="${task.id}"
              >
                ❌
              </button>
            `
              : `
              <button
                class="tasks__item-button"
                aria-label="Редактировать задачу"
                data-js-edit-button="${task.id}"
              >
                ✏️
              </button>
              <button
                class="tasks__item-button"
                aria-label="Удалить задачу"
                data-js-delete-button="${task.id}"
              >
                🗑️
              </button>
            `
          }
        </li>
      `,
    );
    const taskElement = tasksListElement.lastElementChild;
    const taskTextElement = taskElement.querySelector("[data-js-task-text]");
    if (taskTextElement.tagName === "INPUT") {
      taskTextElement.value = task.name;
      return;
    }
    taskTextElement.textContent = task.name;
  });
}

loadTasks();
updateTasks();
