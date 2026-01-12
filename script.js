function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("loginMsg");

  // Demo credentials
  if (username === "admin" && password === "1234") {
    msg.style.color = "green";
    msg.innerText = "Login successful!";
    document.getElementById("admin").classList.remove("hidden");
    window.location.hash = "admin";
  } else {
    msg.style.color = "red";
    msg.innerText = "Invalid username or password";
  }
}
