const formElement = document.querySelector("[data-js-form]");
const inputElement = document.querySelector("[data-js-input]");
const tasksElement = document.querySelector("[data-js-tasks]");
const tasksListElement = tasksElement.firstElementChild;

let tasks = [];
let previousTaskId = 0;
let editingTaskId = null;

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  if (inputElement.value.trim() === "") return;
  tasks.push({
    id: previousTaskId++,
    name: inputElement.value,
    completed: false,
  });
  inputElement.value = "";
  renderTasks(tasks);
});

tasksListElement.addEventListener("change", (event) => {
  const checkboxElement = event.target;
  if (checkboxElement.type !== "checkbox") return;
  const task = tasks.find(
    (task) => task.id === Number(checkboxElement.dataset.jsTaskId),
  );
  if (!task) return;
  task.completed = checkboxElement.checked;
});

tasksListElement.addEventListener("click", (event) => {
  const deleteButtonElement = event.target.closest("[data-js-delete-button]");
  if (!deleteButtonElement) return;
  tasks = tasks.filter(
    (task) => task.id !== Number(deleteButtonElement.dataset.jsDeleteButton),
  );
  renderTasks(tasks);
});

tasksListElement.addEventListener("click", (event) => {
  const editButtonElement = event.target.closest("[data-js-edit-button]");
  if (!editButtonElement) return;
  if (editingTaskId === Number(editButtonElement.dataset.jsEditButton)) {
    editingTaskId = null;
    renderTasks(tasks);
    return;
  }
  editingTaskId = Number(editButtonElement.dataset.jsEditButton);
  renderTasks(tasks);
});

function renderTasks(tasks) {
  debugger;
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
        <li class="tasks__item">
          <label class="tasks__item-label" data-js-task-label>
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
                ? `<input class='tasks__item-text' value='${task.name}' data-js-task-text />`
                : "<span class='tasks__item-text' data-js-task-text></span>"
            }
          </label>
          ${
            isEditing
              ? `
              <button
                class="tasks__item-button"
                aria-label="Редактировать задачу"
                data-js-save-button="${task.id}"
              >
                ✅
              </button>
              <button
                class="tasks__item-button"
                aria-label="Редактировать задачу"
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
    taskTextElement.textContent = task.name;
  });
}

renderTasks(tasks);
