let subjects = [];

function addSubject() {
  let subjectInput = document.getElementById('subjectInput');
  let hoursInput = document.getElementById('hoursInput');

  let name = subjectInput.value;
  let hours = hoursInput.value;

  if (name === '' || hours === '') {
    alert('Please enter subject name and hours!');
    return;
  }

  subjects.push({ name: name, hours: hours });

  subjectInput.value = '';
  hoursInput.value = '';

  displaySubjects();
}

function displaySubjects() {
  let list = document.getElementById('subjectList');
  list.innerHTML = '';

  subjects.forEach(function(subject, index) {
    let li = document.createElement('li');
    li.innerHTML = subject.name + 
    ' - ' + subject.hours + ' hrs/day' +
    ' <button onclick="removeSubject(' + 
    index + ')">X</button>';
    list.appendChild(li);
  });
}

function removeSubject(index) {
  subjects.splice(index, 1);
  displaySubjects();
}

function generateTimetable() {
  if (subjects.length === 0) {
    alert('Please add at least one subject!');
    return;
  }

  let days = ['Monday', 'Tuesday', 'Wednesday',
  'Thursday', 'Friday', 'Saturday'];

  let output = document.getElementById('timetableOutput');
  let html = '<h2>Your Weekly Timetable</h2>';
  html += '<table class="tt-table">';
  html += '<tr><th>Day</th>';

  subjects.forEach(function(subject) {
    html += '<th>' + subject.name + '</th>';
  });
  html += '</tr>';

  days.forEach(function(day) {
    html += '<tr><td>' + day + '</td>';
    subjects.forEach(function(subject) {
      html += '<td>' + subject.hours + ' hrs</td>';
    });
    html += '</tr>';
  });

  html += '</table>';
  output.innerHTML = html;
}