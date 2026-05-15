const todoInput = document.querySelector('#todo-input');
const addBtn = document.querySelector('#add-btn');
const todoList = document.querySelector('#todo-list');
const tasksCount = document.querySelector('#tasks-count');
const clearBtn = document.querySelector('#clear-btn');
const emptyState = document.querySelector('#empty-state');
const filterBtns = document.querySelectorAll('.filter-btn');

let todos = [];
let currentFilter = 'all';

function renderTodos() {
  const filteredTodos = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true;
  });

  todoList.innerHTML = '';

  filteredTodos.forEach(todo => {
    const li = document.createElement('li');
    li.classList.add('todo-item');

    li.innerHTML = `
      <div class="todo-checkbox ${todo.completed ? 'checked' : ''}" data-id="${todo.id}"></div>
      <span class="todo-text ${todo.completed ? 'done' : ''}">${todo.text}</span>
      <button class="delete-btn" data-id="${todo.id}">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    `;

    todoList.appendChild(li);
  });

  const remaining = todos.filter(todo => !todo.completed).length;
  tasksCount.textContent = `${remaining} tâche${remaining > 1 ? 's' : ''} restante${remaining > 1 ? 's' : ''}`;
  emptyState.style.display = filteredTodos.length === 0 ? 'flex' : 'none';
}

function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;

  const newTodo = {
    id: Date.now(),
    text: text,
    completed: false
  };

  todos.push(newTodo);
  todoInput.value = '';
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map(todo => {
    if (todo.id === id) {
      return { ...todo, completed: !todo.completed };
    }
    return todo;
  });
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter(todo => !todo.completed);
  renderTodos();
}

addBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTodo();
});

todoList.addEventListener('click', e => {
  const checkbox = e.target.closest('.todo-checkbox');
  const deleteBtn = e.target.closest('.delete-btn');

  if (checkbox) {
    const id = Number(checkbox.dataset.id);
    toggleTodo(id);
  }

  if (deleteBtn) {
    const id = Number(deleteBtn.dataset.id);
    deleteTodo(id);
  }
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

clearBtn.addEventListener('click', clearCompleted);

renderTodos();