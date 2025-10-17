// ===== Select DOM Elements =====
const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const filterAllBtn = document.getElementById('filterAll');
const filterCompletedBtn = document.getElementById('filterCompleted');
const filterPendingBtn = document.getElementById('filterPending');
const themeToggle = document.getElementById('checkNativeSwitch');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';
let editTaskId = null;


const updateCards = () => {
const totalCompleted = tasks.filter(task => task.completed).length;
const totalPending = tasks.filter(task => !task.completed).length;
const totalTasks = tasks.length;

               // cards(Completed, In Progress, Working Hours) 
document.querySelector('.card.complete h1').textContent = totalCompleted;
document.querySelector('.card.inprogress h1').textContent = totalPending;
document.querySelector('.card.team h1').textContent = totalTasks;
};

                        // Bootstrap Modal (for Editing)
document.body.insertAdjacentHTML('beforeend', `
<div class="modal fade" id="editModal" tabindex="-1">
  <div class="modal-dialog modal-dialog-centered">
    <div class="modal-content custom-edit-modal">
      <div class="modal-header border-0">
        <h5 class="modal-title fw-bold text-center w-100">✏️ Edit Task</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">
        <form id="editForm">
          <div class="mb-3">
            <label class="form-label">Title</label>
            <input type="text" id="editTitle" class="form-control custom-input" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Category</label>
            <input type="text" id="editCategory" class="form-control custom-input" required>
          </div>
          <div class="mb-3">
            <label class="form-label">Due Date</label>
            <input type="date" id="editDate" class="form-control custom-input" required>
          </div>
          <button type="submit" class="btn custom-update-btn w-100">Update Task</button>
        </form>
      </div>
    </div>
  </div>
</div>
`);

const editModal = new bootstrap.Modal(document.getElementById('editModal'));

                                    // Add Task 
taskForm.addEventListener('submit', e => {
  e.preventDefault();

  const title = document.getElementById('title').value.trim();
  const category = document.getElementById('category').value.trim();
  const dueDate = document.getElementById('dueDate').value;

  if (!title || !category || !dueDate) return alert('Please fill all fields');

  const newTask = {
    id: Date.now(),
    title,
    category,
    dueDate,
    completed: false
  };

  tasks.push(newTask);
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
  updateCards();
  taskForm.reset();
});

                                  //  Render Tasks 
const renderTasks = () => {
  taskList.innerHTML = '';

  const filteredTasks = tasks.filter(task => {
  if (currentFilter === 'completed') return task.completed;
  if (currentFilter === 'pending') return !task.completed;
  return true;
});

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `<p class="text-center text-muted">No tasks found.</p>`;
    
    return;
  }
                                     //show tasks on page
filteredTasks.forEach(task => {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6 col-sm-12';

    col.innerHTML = `
  <div class="task-card ${task.completed ? 'completed' : 'pending'}">
    <div class="icon-circle ${task.completed ? 'bg-success' : 'bg-warning'}">
      <i class="bi ${task.completed ? 'bi-check-circle' : 'bi-hourglass-split'}"></i>
    </div>
    <h5 class="main-value ${task.completed ? 'text-success' : 'text-dark'}">${task.title}</h5>
    <p class="subtitle">${task.category}</p>
    <p class="text-muted small">Due: ${task.dueDate}</p>
    <p>
      <span class="status-badge ${task.completed ? 'bg-success' : 'bg-warning text-dark'}">
        ${task.completed ? 'Completed' : 'Pending'}
      </span>
    </p>
    <div class="btn-group">
      <button class="btn btn-sm btn-success" onclick="toggleTask(${task.id})">
        ${task.completed ? 'Undo' : 'Complete'}
      </button>
      <button class="btn btn-sm btn-primary mx-1" onclick="openEditModal(${task.id})">Edit</button>
      <button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})">Delete</button>
    </div>
  </div>
`;

    taskList.appendChild(col);
  });
  
};

                                 // Toggle
const toggleTask = id => {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  localStorage.setItem('tasks', JSON.stringify(tasks));
  renderTasks();
  updateCards();
};

//  Delete Task 
const deleteTask = id => {
  if (confirm('Delete this task?')) {
    tasks = tasks.filter(task => task.id !== id);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
    updateCards();
  }
  
};

//Open Edit Modal
const openEditModal = id => {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  editTaskId = id;
  document.getElementById('editTitle').value = task.title;
  document.getElementById('editCategory').value = task.category;
  document.getElementById('editDate').value = task.dueDate;

  editModal.show();
};

// Update Task (Modal)
document.getElementById('editForm').addEventListener('submit', e => {
e.preventDefault();

const title = document.getElementById('editTitle').value.trim();
const category = document.getElementById('editCategory').value.trim();
const dueDate = document.getElementById('editDate').value;

tasks = tasks.map(task =>
    task.id === editTaskId ? { ...task, title, category, dueDate } : task
  );

localStorage.setItem('tasks', JSON.stringify(tasks));
editModal.hide();
renderTasks();
updateCards();
});

                                           //Filters
filterAllBtn.addEventListener('click', () => {
  currentFilter = 'all';
  renderTasks();
  
});

filterCompletedBtn.addEventListener('click', () => {
  currentFilter = 'completed';
  renderTasks();
});

filterPendingBtn.addEventListener('click', () => {
  currentFilter = 'pending';
  renderTasks();
});


                                      // Theme Toggle(Dark/light)
themeToggle.addEventListener('change', () => {
  const body = document.body;
  const rightGrid = document.querySelector('.rightgrid');
  const leftGrid = document.querySelector('.leftgrid');
  const navbar = document.querySelector('.navbar');
  const cards = document.querySelectorAll('.card');  

  if (themeToggle.checked) {
    body.classList.add('bg-dark', 'text-light');
    rightGrid.classList.add('bg-dark', 'text-light');
    leftGrid.classList.add('bg-dark', 'text-light');

    if (navbar) navbar.classList.add('bg-dark', 'navbar-dark');
    cards.forEach(card => {
      card.classList.add('bg-dark', 'text-light', 'border-light');
    });
    localStorage.setItem('theme', 'dark');
  } 
  else {
    body.classList.remove('bg-dark', 'text-light');
    rightGrid.classList.remove('bg-dark', 'text-light');
    leftGrid.classList.remove('bg-dark', 'text-light');

    if (navbar) navbar.classList.remove('bg-dark', 'navbar-dark');
    cards.forEach(card => {
      card.classList.remove('bg-dark', 'text-light', 'border-light');
    });
    localStorage.setItem('theme', 'light');
  }
});

const themeSwitch = document.getElementById("checkNativeSwitch");
const themeIcon = document.getElementById("themeIcon");

themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeIcon.classList.replace("bi-moon-stars-fill", "bi-sun-fill");
    localStorage.setItem("theme", "dark");
  } else {
    themeIcon.classList.replace("bi-sun-fill", "bi-moon-stars-fill");
    localStorage.setItem("theme", "light");
  }
});



renderTasks();
updateCards();


