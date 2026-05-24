let scores = [];

function addScore() {
  let subject = document.getElementById('analyticsSubject');
  let score = document.getElementById('analyticsScore');

  if (subject.value === '' || score.value === '') {
    alert('Please enter subject and score!');
    return;
  }

  scores.push({
    name: subject.value,
    score: parseInt(score.value)
  });

  subject.value = '';
  score.value = '';

  displayScores();
  updateChart();
}

function displayScores() {
  let list = document.getElementById('scoreList');
  list.innerHTML = '';

  scores.forEach(function(item) {
    let li = document.createElement('li');
    li.innerHTML = item.name + ' - ' + item.score + '%';
    list.appendChild(li);
  });
}

let chart;

function updateChart() {
  let labels = scores.map(function(item) {
    return item.name;
  });

  let data = scores.map(function(item) {
    return item.score;
  });

  let ctx = document.getElementById('myChart');

  if (chart) {
    chart.destroy();
  }

  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Score %',
        data: data,
        backgroundColor: '#4f46e5',
        borderRadius: 8
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });
}