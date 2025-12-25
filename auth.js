// Auth Logic

// Check if user is logged in
function checkAuth() {
  const user = localStorage.getItem("currentUser");
  const path = window.location.pathname;

  // If not logged in and not on login/signup page, redirect to login
  if (!user && !path.includes("login.html") && !path.includes("signup.html")) {
    window.location.href = "login.html";
  }

  // If logged in and on login/signup page, redirect to dashboard
  if (user && (path.includes("login.html") || path.includes("signup.html"))) {
    window.location.href = "index.html";
  }

  return user;
}

// Signup Function
function signup() {
  const username = document.getElementById("signupUsername").value.trim();
  const password = document.getElementById("signupPassword").value;

  if (!username || !password) {
    alert("Please enter both username and password");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find((u) => u.username === username)) {
    alert("Username already exists!");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Signup successful! Please login.");
  window.location.href = "login.html";
}

// Login Function
function login() {
  const username = document.getElementById("loginUsername").value.trim();
  const password = document.getElementById("loginPassword").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (user) {
    localStorage.setItem("currentUser", username);
    window.location.href = "index.html";
  } else {
    alert("Invalid username or password");
  }
}

// Logout Function
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
}
