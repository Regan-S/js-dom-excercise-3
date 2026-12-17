/* Navigation sidebar ----------------------------------------------------- */
function toggleNav() {
  var sidebar = document.querySelector('.nav-sidebar');
  var sidebarList = document.querySelector('.nav-sidebar ul');

  if (!sidebar || !sidebarList) {
    return;
  }

  var isOpen = sidebar.dataset.open === 'true';

  sidebar.style.width = isOpen ? '50px' : '250px';
  sidebarList.style.visibility = isOpen ? 'hidden' : 'visible';
  sidebar.dataset.open = String(!isOpen);
}


/* Login form ------------------------------------------------------------- */
var LOGIN_USERNAME = 'regan';
var LOGIN_PASSWORD = '224466';

function validateLogin(event) {
  event = event || window.event;

  if (event) {
    event.preventDefault();
  }

  var usernameInput = document.getElementById('uname');
  var passwordInput = document.getElementById('pwd');
  var modal = document.querySelector('.modal');

  if (!usernameInput || !passwordInput) {
    return false;
  }

  var isValid = usernameInput.value === LOGIN_USERNAME &&
    passwordInput.value === LOGIN_PASSWORD;

  if (isValid) {
    window.location.href = 'index.html';
    return true;
  }

  if (modal) {
    modal.style.display = 'block';
  }

  return false;
}

function dismissModal() {
  var modal = document.querySelector('.modal');

  if (modal) {
    modal.style.display = 'none';
  }
}


// The modal should only appear after an unsuccessful login attempt.
if (document.querySelector('.modal')) {
  dismissModal();
}

var loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', validateLogin);
}
