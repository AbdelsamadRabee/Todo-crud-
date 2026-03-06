let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
let editIndex = null;
let deleteIndex = null;

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}
function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const card = document.createElement('div');
        card.className = "card-task d-flex justify-content-between align-items-center ";
        card.innerHTML = `
        <div>
        <input type="checkbox" class="form-check-input me-2" ${task.done? 'checked' : ''} onclick="toggleTask(${index})" />
        <span class="task-text ${task.done ? 'done' : ''}">${task.text}</span>
        </div>
        <div class="d-flex gap-4">

        <button class="btn btn-sm btn-outline-info " onclick="openEdit(${index})">
        <i class="fas fa-edit"></i>
        </button>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteTask(${index})">
        <i class="fas fa-trash"></i>
        </button>
        </div>
        `;
        taskList.appendChild(card);
    });
}
function addTask() {
    const input = document.getElementById('newTaskInput');
    const text = input.value.trim();
    if (text) {
        tasks.push({ text, done: false });
        saveTasks();
        renderTasks();
        input.value = '';
        bootstrap.Modal.getInstance(document.getElementById('addModal')).hide();
    }

}
function openEdit(index) {
    editIndex = index;
    document.getElementById('editTaskInput').value = tasks[index].text;
    new bootstrap.Modal(document.getElementById('editModal')).show();
}
function saveEdit() {
    const text = document.getElementById('editTaskInput').value.trim();
    if (text && editIndex !== null) {
        tasks[editIndex].text = text;
        saveTasks();
        renderTasks();
        bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
    }
}
function deleteTask(index) {
    deleteIndex = index;
    new bootstrap.Modal(document.getElementById('deleteModal')).show();
}
function confirmDelete() {
    tasks.splice(deleteIndex, 1);
    saveTasks();
    renderTasks();
    deleteIndex = null;
    bootstrap.Modal.getInstance(document.getElementById('deleteModal')).hide();
}
function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    saveTasks();
    renderTasks();
}

renderTasks();
