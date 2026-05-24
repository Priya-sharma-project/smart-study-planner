// Dashboard JS - Same as timetable.js
let tasks = [];

function addTask() {
  let input = document.getElementById('taskInput');
  let priority = document.getElementById('prioritySelect');
  let taskText = input.value;
  let priorityValue = priority.value;

  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  tasks.push({
    text: taskText,
    priority: parseInt(priorityValue)
  });

  input.value = '';
  sortAndDisplay();
}

function sortAndDisplay() {
  tasks.sort(function(a, b) {
    return a.priority - b.priority;
  });

  let list = document.getElementById('taskList');
  list.innerHTML = '';

  tasks.forEach(function(task, index) {
    let li = document.createElement('li');
    let label = task.priority === 1 ? 'High' :
    task.priority === 2 ? 'Medium' : 'Low';
    let color = task.priority === 1 ? '#ef4444' :
    task.priority === 2 ? '#f59e0b' : '#10b981';

    li.innerHTML =
    '<span style="color:' + color + '">● ' +
    label + '</span> ' + task.text +
    ' <button onclick="deleteTask(' +
    index + ')">X</button>';

    list.appendChild(li);
  });

  document.getElementById('tasksDone').textContent =
  tasks.length;

  showSuggestion();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  sortAndDisplay();
}

function showSuggestion() {
  let suggestion = '';
  let highTasks = tasks.filter(function(t) {
    return t.priority === 1;
  });

  if (highTasks.length >= 2) {
    suggestion = '⚠️ You have ' + highTasks.length +
    ' high priority tasks! Focus on them first!';
  } else if (tasks.length === 0) {
    suggestion = '🎉 No tasks! Add new tasks!';
  } else {
    suggestion = '✅ Keep going! You are doing great!';
  }

  document.getElementById('suggestionText').textContent =
  suggestion;
}

function updateStreak() {
  let today = new Date().toDateString();
  let lastDate = localStorage.getItem('lastStudyDate');
  let streak = parseInt(localStorage.getItem('streak')) || 0;

  if (lastDate !== today) {
    streak = streak + 1;
    localStorage.setItem('streak', streak);
    localStorage.setItem('lastStudyDate', today);
  }

  document.getElementById('streak').textContent =
  streak + ' Days';
}

updateStreak();