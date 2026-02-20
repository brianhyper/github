const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => {
    toast.classList.remove("show");
  }, 1800);
}

function createTaskElement(taskText) {
  const li = document.createElement("li");
  li.className = "task";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = taskText;

  const actions = document.createElement("div");
  actions.className = "actions";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete";

  editBtn.addEventListener("click", () => {
    const updatedText = prompt("Edit your task:", text.textContent);
    if (updatedText !== null && updatedText.trim() !== "") {
      text.textContent = updatedText.trim();
    }
  });

  deleteBtn.addEventListener("click", () => {
    li.classList.add("removing");
    li.addEventListener(
      "animationend",
      () => {
        li.remove();
      },
      { once: true }
    );
  });

  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
    if (checkbox.checked) {
      showToast("Congratulation! Task completed.");
    }
  });

  actions.append(editBtn, deleteBtn);
  li.append(checkbox, text, actions);
  return li;
}

function addTask() {
  const value = taskInput.value.trim();
  if (!value) return;
  const taskElement = createTaskElement(value);
  taskList.prepend(taskElement);
  taskInput.value = "";
  taskInput.focus();
}

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addTask();
  }
});
