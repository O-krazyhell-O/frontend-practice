const formElement = document.querySelector("[data-js-form]");
const inputElement = document.querySelector("[data-js-input]");
const tasksElement = document.querySelector("[data-js-tasks]");
const tasksListElement = tasksElement.firstElementChild;

let tasks = [];
let previousTaskId = 0;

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

function renderTasks(tasks) {
  if (tasks.length === 0) {
    tasksListElement.textContent = "Пусто — можно выдохнуть";
    return;
  }
  tasksListElement.textContent = "";
  tasks.forEach((task) => {
    tasksListElement.insertAdjacentHTML(
      "beforeend",
      `
        <li class="tasks__item">
          <label class="tasks__item-label">
            <input
              class="tasks__item-checkbox"
              type="checkbox"
              name="task${task.id}"
              id="task${task.id}"
            />
            <p class="tasks__item-text" data-js-task-text></p>
          </label>
          <button
            class="tasks__item-button"
            aria-label="Редактировать задачу"
          >
            ✏️
          </button>
          <button
            class="tasks__item-button"
            aria-label="Удалить задачу"
          >
            🗑️
          </button>
        </li>
      `,
    );
    const taskElement = tasksListElement.lastElementChild;
    const taskTextElement = taskElement.querySelector("[data-js-task-text]");
    taskTextElement.textContent = task.name;
  });
}

renderTasks(tasks);
