const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');
  li.className =
    "flex justify-between items-center bg-indigo-100 px-4 py-2 rounded-lg shadow-sm hover:shadow-md transition duration-300 animate-fadeIn";

  const span = document.createElement('span');
  span.textContent = taskText;
  span.className = "flex-1 cursor-pointer transition-colors duration-300";

  span.addEventListener('click', () => {
    span.classList.toggle('line-through');
    span.classList.toggle('text-gray-400');
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.innerHTML = '🗑️';
  deleteBtn.className =
    "ml-4 text-red-500 hover:text-red-700 transition transform hover:scale-125";

  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    li.classList.add('animate-fadeOut');
    setTimeout(() => li.remove(), 300);
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = '';
});

// Optional animations using Tailwind plugin (or custom CSS if you want more)
