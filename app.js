let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const name = document.getElementById("taskName").value.trim();
  const deadline = document.getElementById("taskDeadline").value;
  const category = document.getElementById("taskCategory").value;
  const notes = document.getElementById("taskNotes").value.trim();

  if (!name || !deadline) {
    alert("⚠️ Please enter task name and deadline!");
    return;
  }

  const task = {
    id: Date.now(),
    name,
    deadline,
    category,
    notes,
    done: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
  clearForm();
}

function clearForm() {
  document.getElementById("taskName").value = "";
  document.getElementById("taskDeadline").value = "";
  document.getElementById("taskNotes").value = "";
}

function renderTasks() {
  const list = document.getElementById("taskList");

  if (tasks.length === 0) {
    list.innerHTML = "No tasks yet. Add one above!";
    return;
  }

  const sorted = [...tasks].sort((a, b) =>
    new Date(a.deadline) - new Date(b.deadline)
  );

  list.innerHTML = sorted.map(task => {
    const deadlineDate = new Date(task.deadline);
    const now = new Date();
    const hoursLeft = (deadlineDate - now) / (1000 * 60 * 60);
    const isUrgent = hoursLeft <= 24 && !task.done;
    const isOverdue = hoursLeft < 0 && !task.done;

    return `
      <div class="task-item ${isUrgent ? 'urgent' : ''} ${task.done ? 'done' : ''}">
        <div class="task-info">
          <h3>${task.name}</h3>
          <p>📅 ${deadlineDate.toLocaleString()}</p>
          <p>🏷️ ${task.category}</p>
          ${task.notes ? `<p>📝 ${task.notes}</p>` : ""}
          <span class="badge ${task.done ? 'done' : isOverdue ? 'urgent' : isUrgent ? 'urgent' : 'normal'}">
            ${task.done ? '✅ Done' : isOverdue ? '🔴 Overdue' : isUrgent ? '⚡ Urgent' : '🟡 Pending'}
          </span>
        </div>
        <div class="task-actions">
          ${!task.done ? `<button onclick="markDone(${task.id})">✅ Done</button>` : ""}
          <button onclick="deleteTask(${task.id})">🗑️ Delete</button>
        </div>
      </div>
    `;
  }).join("");
}

function markDone(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: true } : t);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  renderTasks();
}

async function getAISuggestions() {
  if (tasks.length === 0) {
    document.getElementById("aiResponse").innerText = "⚠️ Add some tasks first!";
    return;
  }

  const pendingTasks = tasks.filter(t => !t.done);

  const taskSummary = pendingTasks.map(t => {
    const hoursLeft = ((new Date(t.deadline) - new Date()) / (1000 
