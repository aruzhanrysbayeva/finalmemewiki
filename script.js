const to=document.getElementById("h0");
const title=document.getElementById("h1");
const main=document.getElementById("h11")
title.addEventListener("mouseenter", function(){
    title.style.transition = "all 2s ease";
    title.style.color = "#00CAFF";
    title.style.transform = "scale(1.5)";
    main.style.transition = "all 2s ease";
    main.style.color = "#FF0066";
    main.style.transform = "scale(1.5)";
    to.style.transition = "all 2s ease";
    to.style.color = "#FFE100";
    to.style.transform = "scale(1.5)";
});
title.addEventListener("mouseleave", function(){
    title.style.transform = "scale(1)";
    main.style.transform = "scale(1)";
    to.style.transform = "scale(1)";
});

const images=document.querySelectorAll('.carousel-image');
let currentIndex=0;
document.getElementById('nextBtn').addEventListener('click', function(){
    images[currentIndex].classList.remove('active');
    currentIndex=(currentIndex+1)%images.length;
    images[currentIndex].classList.add('active');
},5000);
document.getElementById('prevBtn').addEventListener('click', function(){
    images[currentIndex].classList.remove('active');
    currentIndex=(currentIndex-1+images.length)%images.length;
    images[currentIndex].classList.add('active');
},5000);

setInterval(function(){
    images[currentIndex].classList.remove('active');
    currentIndex=(currentIndex+1)%images.length;
    images[currentIndex].classList.add('active');
},5000);



const toggle = document.getElementById("theme-toggle");
const body = document.body;

if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  toggle.textContent = "light mode \u{263C}";
}

toggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    toggle.textContent = "light mode \u{263C}";
    localStorage.setItem("theme", "dark");
  } else {
    toggle.textContent = "dark mode \u{263E}";
    localStorage.setItem("theme", "light");
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const loginLink = document.querySelector('.nav-link[href="login/login.html"]');

  if (loggedInUser && loginLink) {
    loginLink.textContent = "Profile";
    loginLink.href = "login/profile.html"; 
  }
});