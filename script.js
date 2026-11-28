const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const count = document.querySelector("#task-count");
const empty = document.querySelector("#empty-state");
const clearButton = document.querySelector("#clear-completed");

let tasks = JSON.parse(localStorage.getItem("todo-tasks") || "[]");

function save() {
  localStorage.setItem("todo-tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";
  tasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark task complete");
    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      save();
      render();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const remove = document.createElement("button");
    remove.className = "delete";
    remove.type = "button";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      tasks = tasks.filter(item => item.id !== task.id);
      save();
      render();
    });

    item.append(checkbox, text, remove);
    list.append(item);
  });

  const remaining = tasks.filter(task => !task.completed).length;
  count.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  empty.hidden = tasks.length > 0;
  clearButton.hidden = !tasks.some(task => task.completed);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, completed: false });
  save();
  render();
  form.reset();
  input.focus();
});

clearButton.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.completed);
  save();
  render();
});

render();
