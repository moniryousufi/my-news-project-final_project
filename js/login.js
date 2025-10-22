const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("username");
    document.cookie =
      "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "login.html";
  });
}

const setCookie = (name, value, seconds) => {
  const expires = new Date(Date.now() + seconds * 1000).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/`;
};

const getCookie = (name) => {
  const cookies = document.cookie.split("; ");
  for (let cookie of cookies) {
    const [key, value] = cookie.split("=");
    if (key === name) return value;
  }
  return null;
};

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "admin" && password === "1234") {
    setCookie("username", username, 3600); 
    localStorage.setItem("username", username);
    document.getElementById("message").style.color = "green";
    document.getElementById("message").textContent = "شما موفقانه وارد شدید!";
    setTimeout(() => (window.location.href = "index.html"), 1000);
  } else {
    document.getElementById("message").style.color = "red";
    document.getElementById("message").textContent =
      "نام کاربری یا رمز اشتباه است!";
  }
});

window.onload = () => {
  const cookieUser = getCookie("username");
  const localUser = localStorage.getItem("username");
  if (cookieUser || localUser) {
    window.location.href = "index.html";
  }
};
