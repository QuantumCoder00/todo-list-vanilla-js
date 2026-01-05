/*
 To Do List Application
 Built with Vanilla JavaScript
 Features:
 - Add and delete tasks
 - Save tasks in LocalStorage
 - Display Persian date
*/
// Save all tasks to LocalStorage
function saveTasksToLocalStorage() {
  const tasks = Array.from(document.querySelectorAll('.task-list li span')).map(span => span.textContent);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
// Load saved tasks from LocalStorage
function loadTasksFromLocalStorage() {
  const storedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
  storedTasks.forEach(taskText => {
    const li = document.createElement('li');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    const span = document.createElement('span');
    span.textContent = taskText;
    li.appendChild(checkbox);
    li.appendChild(span);

    document.querySelector('.task-list').appendChild(li);
  });
} 
// Run application after DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  loadTasksFromLocalStorage()
  // Convert English numbers to Persian
  function toPersianNumber(number) {
    return number.toString().replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  }
  // Convert Persian numbers to English
  function toEnglishNumber(str) {
    return str.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
  } 
  // Get today's Persian date
  const persianMonths = [
    'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
    'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
  ]; 
  const today = new Date();
  const faDateParts = new Intl.DateTimeFormat('fa-IR-u-ca-persian').formatToParts(today);
  const day = faDateParts.find(p => p.type === 'day').value;
  const monthPart = faDateParts.find(p => p.type === 'month');
  const year = faDateParts.find(p => p.type === 'year').value;
  if (monthPart && monthPart.value) {
    const monthValueEnglish = toEnglishNumber(monthPart.value);
    const monthIndex = parseInt(monthValueEnglish, 10) - 1;
    if (monthIndex >= 0 && monthIndex < persianMonths.length) {
      document.querySelector('.month').innerText = persianMonths[monthIndex];
    }
  }
document.querySelector('.day').innerText = toPersianNumber(day);
document.querySelector('.year').innerText = toPersianNumber(year);
  const persianWeekdays = ['یک‌شنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنج‌شنبه','جمعه','شنبه'];
  const weekDayName = persianWeekdays[today.getDay()];
  document.querySelector('.weekday').innerText = weekDayName;
// Add new task popup logic
  const addBtn = document.querySelector('.add-btn');
  const addPopup = document.getElementById('add-popup');
  addBtn.addEventListener('click', () => {
    addPopup.innerHTML = '';
    const title = document.createElement('h3');
    title.textContent = 'افزودن کار جدید';
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = 'کار جدید رو اینجا بنویس ...';
    input.id = 'new-task-input';
    const addButton = document.createElement('button');
    addButton.textContent = 'افزودن';
    addButton.id = 'confirm-add';
    const exitButton = document.createElement('button');
    exitButton.textContent = 'خروج';
    exitButton.id = 'exit-add';
    addPopup.appendChild(title);
    addPopup.appendChild(input);
    addPopup.appendChild(addButton);
    addPopup.appendChild(exitButton);
    addPopup.style.display = 'block';
    input.focus();
// Create and add a new task
    const addTask = () => {
      const taskText = input.value.trim();
      if (taskText) {
        const li = document.createElement('li');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        const span = document.createElement('span');
        span.textContent = taskText;
        li.appendChild(checkbox);
        li.appendChild(span);
        document.querySelector('.task-list').appendChild(li);
        input.value = '';
        input.focus(); 
      } else {
        alert('تسک نباید خالی باشه');
      }
      saveTasksToLocalStorage();
    };
    const closePopup = () => {
      addPopup.style.display = 'none';
    };
    addButton.addEventListener('click', addTask);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });
    addButton.addEventListener('keydown', e => { if (e.key === 'Enter') addTask(); });
    exitButton.addEventListener('click', closePopup);
    exitButton.addEventListener('keydown', e => { if (e.key === 'Enter') closePopup(); });
  });
// Delete selected tasks logic
  const deleteBtn = document.querySelector('.delete-btn');
  const deletePopup = document.getElementById('delete-popup');
  deleteBtn.addEventListener('click', () => {
    deletePopup.innerHTML = '';
    const title = document.createElement('h3');
    title.textContent = 'کارهایی که می‌خوای حذف کنی رو انتخاب کن:';
    deletePopup.appendChild(title);
    const dropdownBtn = document.createElement('button');
    dropdownBtn.textContent = 'انتخاب کارها ';
    dropdownBtn.className = 'dropdown-btn';
    const dropdownContent = document.createElement('div');
    dropdownContent.className = 'dropdown-content';
    const selectAllDiv = document.createElement('div');
    const selectAllCheckbox = document.createElement('input');
    selectAllCheckbox.type = 'checkbox';
    selectAllCheckbox.id = 'select-all';
    const selectAllLabel = document.createElement('label');
    selectAllLabel.setAttribute('for', 'select-all');
    selectAllLabel.textContent = 'انتخاب همه';
    selectAllDiv.appendChild(selectAllCheckbox);
    selectAllDiv.appendChild(selectAllLabel);
    dropdownContent.appendChild(selectAllDiv);
    const tasks = document.querySelectorAll('.task-list li');
    tasks.forEach((task, index) => {
      const taskDiv = document.createElement('div');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'task-to-delete';
      checkbox.value = index;
      checkbox.id = `task-${index}`;
      const label = document.createElement('label');
      label.setAttribute('for', `task-${index}`);
      label.textContent = task.textContent;
      taskDiv.appendChild(checkbox);
      taskDiv.appendChild(label);
      dropdownContent.appendChild(taskDiv);
    });
    dropdownBtn.addEventListener('click', () => {
      dropdownContent.classList.toggle('show');
    });
    selectAllCheckbox.addEventListener('change', () => {
      const allChecks = dropdownContent.querySelectorAll('.task-to-delete');
      allChecks.forEach(cb => cb.checked = selectAllCheckbox.checked);
    });
    const confirmBtn = document.createElement('button');
    confirmBtn.textContent = 'حذف';
    confirmBtn.id = 'confirm-delete';
    const exitBtn = document.createElement('button');
    exitBtn.textContent = 'خروج';
    exitBtn.id = 'exit-delete';
    deletePopup.appendChild(dropdownBtn);
    deletePopup.appendChild(dropdownContent);
    deletePopup.appendChild(confirmBtn);
    deletePopup.appendChild(exitBtn);
    deletePopup.style.display = 'block';
// Confirm and remove selected tasks
    confirmBtn.addEventListener('click', () => {
      const selected = dropdownContent.querySelectorAll('.task-to-delete:checked');
      const allTasks = document.querySelectorAll('.task-list li');
      selected.forEach(cb => {
        const index = parseInt(cb.value, 10);
        if (allTasks[index]) allTasks[index].remove();
      });
      deletePopup.style.display = 'none';
    });
    saveTasksToLocalStorage();
     exitBtn.addEventListener('click', () => {
      deletePopup.style.display = 'none';
    });
  });
});