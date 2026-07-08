function showSection(sectionId) {
  document.querySelectorAll(".section").forEach(section => {
    section.classList.remove("active");
  });

  document.getElementById(sectionId).classList.add("active");
}

function signup() {
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;

  if (!name || !email || !password) {
    document.getElementById("signupMessage").textContent = "Please fill all fields.";
    return;
  }

  const user = { name, email, password };
  localStorage.setItem("footballUser", JSON.stringify(user));

  document.getElementById("signupMessage").textContent = "Account created! Please login.";

  setTimeout(() => showSection("login"), 800);
}

function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  const savedUser = JSON.parse(localStorage.getItem("footballUser"));

  if (savedUser && savedUser.email === email && savedUser.password === password) {
    localStorage.setItem("isLoggedIn", "true");
    document.getElementById("loginMessage").textContent = "Login successful!";
    updateNavigation();
    setTimeout(() => showSection("home"), 600);
  } else {
    document.getElementById("loginMessage").textContent = "Invalid email or password.";
  }
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  updateNavigation();
  showSection("home");
  alert("You have logged out.");
}

function updateNavigation() {
  const loggedIn = localStorage.getItem("isLoggedIn") === "true";

  document.getElementById("loginBtn").classList.toggle("hidden", loggedIn);
  document.getElementById("signupBtn").classList.toggle("hidden", loggedIn);
  document.getElementById("logoutBtn").classList.toggle("hidden", !loggedIn);
}

function showMatch(matchName) {
  const loggedIn = localStorage.getItem("isLoggedIn") === "true";
  const message = document.getElementById("matchMessage");

  if (loggedIn) {
    message.textContent = "⚽ You selected: " + matchName;
  } else {
    message.textContent = "Please login to view match details.";
  }
}

updateNavigation();
// Default User

const defaultUser = {
    username: "maya",
    password: "pavithra"
};

// Store only once
if (!localStorage.getItem("footballUser")) {
    localStorage.setItem(
        "footballUser",
        JSON.stringify(defaultUser)
    );
}

function login() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let user = JSON.parse(localStorage.getItem("footballUser"));

    if(username === user.username && password === user.password){

        localStorage.setItem("loggedIn","true");
        localStorage.setItem("currentUser",user.username);

        window.location.href="dashboard.html";

    }else{

        document.getElementById("msg").innerHTML="Invalid Username or Password";

    }

}

// Dashboard

if(window.location.pathname.includes("dashboard.html")){

    if(localStorage.getItem("loggedIn")!="true"){

        window.location.href="login.html";

    }

    document.getElementById("welcome").innerHTML=
    "Hello, "+localStorage.getItem("currentUser");

}

function logout(){

    localStorage.removeItem("loggedIn");
    localStorage.removeItem("currentUser");

    window.location.href="index.html";

}