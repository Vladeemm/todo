const taskInput = document.getElementById('task__input');
const tasksList = document.getElementById('tasks__list');
const tasksBtn = document.getElementById('tasks__add');

const STORAGE_KEY = 'tasks';

function loadTasks() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function createTask (text) {
  const task = document.createElement('div');
  task.className = 'task';

  const title = document.createElement('div');
  title.className = 'task__title';
  title.textContent = text;

  const removeBtn = document.createElement('a');
  removeBtn.className = 'task__remove';
  removeBtn.href = '#';
  removeBtn.textContent = '×';


  removeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    task.remove();
    saveTasks(loadTasks().filter((t) => t !== text));
  });

  task.append(title, removeBtn);
  tasksList.append(task);
};

taskInput.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter') return;
  event.preventDefault();

  const text = taskInput.value.trim();
  if (!text) return;

  createTask(text);
  saveTasks([...loadTasks(), text]);

  taskInput.value = '';
  taskInput.focus();
}); 

tasksBtn.addEventListener('click', (event) => {
  event.preventDefault();  
  const text = taskInput.value.trim();
  if (!text) return;

  createTask(text);
  saveTasks([...loadTasks(), text]);

  taskInput.value = '';
  taskInput.focus();
});

loadTasks().forEach((text) => createTask(text));
