class Stack {
  constructor() { this.items = []; }
  push(item) { this.items.push(item); }
  pop() { return this.items.pop(); }
  isEmpty() { return this.items.length === 0; }
}

class Queue {
  constructor() { this.items = []; }
  enqueue(item) { this.items.push(item); }
  dequeue() { return this.items.shift(); }
  isEmpty() { return this.items.length === 0; }
}

let studyHistory = new Stack();
let taskQueue = new Queue();

function addToHistory() {
  let input = document.getElementById('historyInput');
  let subject = input.value;
  if (subject === '') {
    alert('Subject likho!');
    return;
  }
  studyHistory.push(subject);
  input.value = '';
  updateHistoryDisplay();
}

function popHistory() {
  if (studyHistory.isEmpty()) {
    alert('History empty hai!');
    return;
  }
  let removed = studyHistory.pop();
  alert('Removed: ' + removed);
  updateHistoryDisplay();
}

function addToQueue() {
  let input = document.getElementById('queueInput');
  let task = input.value;
  if (task === '') {
    alert('Task likho!');
    return;
  }
  taskQueue.enqueue(task);
  input.value = '';
  updateQueueDisplay();
}

function completeQueueTask() {
  if (taskQueue.isEmpty()) {
    alert('Queue empty hai!');
    return;
  }
  let completed = taskQueue.dequeue();
  alert('Completed: ' + completed);
  updateQueueDisplay();
}

function updateHistoryDisplay() {
  let list = document.getElementById('historyList');
  list.innerHTML = '';
  let items = [...studyHistory.items].reverse();
  items.forEach(function(item) {
    let li = document.createElement('li');
    li.textContent = item;
    list.appendChild(li);
  });
}

function updateQueueDisplay() {
  let list = document.getElementById('queueList');
  list.innerHTML = '';
  taskQueue.items.forEach(function(item, index) {
    let li = document.createElement('li');
    li.textContent = (index + 1) + '. ' + item;
    list.appendChild(li);
  });
}