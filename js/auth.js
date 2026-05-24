function signup() {
  let name = document.getElementById('signupName').value;
  let pass = document.getElementById('signupPass').value;

  if (name === '' || pass === '') {
    alert('Please fill all fields!');
    return;
  }

  localStorage.setItem('userName', name);
  localStorage.setItem('userPass', pass);

  alert('Account created! Please login!');
  showLogin();
}

function login() {
  let name = document.getElementById('loginName').value;
  let pass = document.getElementById('loginPass').value;

  let savedName = localStorage.getItem('userName');
  let savedPass = localStorage.getItem('userPass');

  if (name === '' || pass === '') {
    alert('Please fill all fields!');
    return;
  }

  if (name === savedName && pass === savedPass) {
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('currentUser', name);
    window.location.href = 'dashboard.html';
  } else {
    alert('Wrong name or password!');
  }
}

function showSignup() {
  document.getElementById('loginBox').style.display = 'none';
  document.getElementById('signupBox').style.display = 'block';
}

function showLogin() {
  document.getElementById('signupBox').style.display = 'none';
  document.getElementById('loginBox').style.display = 'block';
}