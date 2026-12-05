const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const priorityInput = document.getElementById('task-priority');
const taskList = document.getElementById('task-list');

// Load saved tasks (or start with an empty list)
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const item = document.createElement('div');
    item.className = 'task-item ' + task.priority;
    if (task.completed) item.classList.add('completed');

    const text = document.createElement('span');
    text.textContent = task.title;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'toggle-btn';
    toggleBtn.textContent = task.completed ? 'Undo' : 'Done';
    toggleBtn.addEventListener('click', () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    actions.append(toggleBtn, deleteBtn);
    item.append(text, actions);
    taskList.append(item);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  tasks.push({
    title: titleInput.value.trim(),
    priority: priorityInput.value,
    completed: false,
  });

  saveTasks();
  renderTasks();
  form.reset();
});

renderTasks()
