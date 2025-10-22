// Navbar
const texts = [
  "خبرنما منبع حقایق و واقعیت ها در افغانستان و جهان",
  "با ما همراه باشید برای دریافت تازه ترین اخبار",
];
const typingElement = document.querySelector(".typing");
let textIndex = 0;
let charIndex = 0;
let typingSpeed = 150;
let erasingSpeed = 100;
let delayBetweenTexts = 1000;

function type() {
  if (charIndex < texts[textIndex].length) {
    typingElement.textContent += texts[textIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingSpeed);
  } else {
    setTimeout(erase, delayBetweenTexts);
  }
}

function erase() {
  if (charIndex > 0) {
    typingElement.textContent = texts[textIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingSpeed);
  } else {
    textIndex = (textIndex + 1) % texts.length;
    setTimeout(type, typingSpeed);
  }
}

document.addEventListener("DOMContentLoaded", function () {
  setTimeout(type, delayBetweenTexts);
});

// جستجو در صفحه
function searchText() {
  const text = document.getElementById("searchInput").value;
  if (text) {
    const found = window.find(text);
    if (!found) alert("موردی یافت نشد!");
  }
}

document
  .getElementById("searchInput")
  .addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      searchText();
    }
  });

// ساعت
function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  document.getElementById(
    "clock"
  ).textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);
updateClock();

// sidebar
const newsContainer = document.getElementById("news-events");

function getRandomItems(arr, count) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function renderEvents() {
  const selectedAFG = getRandomItems(AFGNews, 2);
  const selectedWorld = getRandomItems(worldnews, 3);
  const selectedEvents = [...selectedAFG, ...selectedWorld].sort(
    () => Math.random() - 0.5
  );

  newsContainer.innerHTML = "";

  selectedEvents.forEach((news) => {
    const eventDiv = document.createElement("div");
    eventDiv.classList.add("event", "d-block", "mb-3");
    eventDiv.innerHTML = `
      <img src="${news.image}" alt="${news.title}">
      <p >${news.title}</p>
    `;
    newsContainer.appendChild(eventDiv);
  });
}

renderEvents();
setInterval(renderEvents, 20000);

// مهم ترین ها
const container = document.getElementById("news-container");

function getRandomNews(arr, count) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
const randomNews = getRandomNews(news, 7);

randomNews.forEach((item) => {
  const card = document.createElement("div");
  card.className = "news-card";

  card.innerHTML = `
    <img src="${item.image}" alt="${item.title}" class="news-image">
    <div class="news-content">
      <h3 class="news-title">${item.title}</h3>
      <p class="news-description">${item.description}</p>
      <div class="news-footer">
        <span>${item.date}</span>
        <span>${item.source ? item.source : "بدون منبع"}</span>
      </div>
    </div>
  `;

  container.appendChild(card);
});

//  contect page
const form = document.querySelector(".form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const inputs = form.querySelectorAll(".input");

  let empty = false;
  inputs.forEach((input) => {
    if (input.value.trim() === "") {
      empty = true;
    }
  });

  if (empty) {
    alert("لطفاً همه خانه‌ها را پر کنید!");
  } else {
    alert("پیام شما با موفقیت ارسال شد!");
    form.reset(); // پاک کردن مقادیر فرم بعد از ارسال موفق
  }
});
