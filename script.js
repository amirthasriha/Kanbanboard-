// script.js

function allowDrop(ev) {
  ev.preventDefault();
}

function drag(ev) {
  ev.dataTransfer.setData("text", ev.target.id);
}

function drop(ev) {
  ev.preventDefault();
  const data = ev.dataTransfer.getData("text");
  const targetColumn = ev.target.closest(".column");
  
  if (targetColumn) {
    targetColumn.appendChild(document.getElementById(data));
  }
}

function addTask(columnId) {
  const input = document.getElementById(columnId + "-input");
  const text = input.value.trim();

  if (!text) return;

  const task = document.createElement("div");
  task.className = "task";
  task.textContent = text;
  task.id = "task-" + Date.now();
  task.draggable = true;

  task.addEventListener("dragstart", drag);

  document.getElementById(columnId).appendChild(task);

  input.value = "";
}
