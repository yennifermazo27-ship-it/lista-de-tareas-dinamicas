const taskInput = document.getElementById('taskInput');
const statusSelect = document.getElementById('status');
const taskList = document.getElementById('taskList');
const addBtn = document.getElementById('addBtn');


addBtn.addEventListener('click', () => {
const text = taskInput.value;
const status = statusSelect.value;


if (text === '') {
alert('Escribe una tarea');
return;
}


const task = document.createElement('div');
task.classList.add('task', status);
task.textContent = text;


taskList.appendChild(task);
taskInput.value = '';
});