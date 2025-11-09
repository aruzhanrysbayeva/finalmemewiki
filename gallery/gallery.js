const memes = [
  { title: "Distracted guy", image: "https://i.imgflip.com/1ur9b0.jpg", description: "The guy looks at another girl while his girlfriend is indignant." },
  { title: "Mocking SpongeBob", image: "https://i.imgflip.com/1otk96.jpg", description: "SpongeBob repeats words in an ironic manner." },
  { title: "A woman yells at a cat", image: "https://i.imgflip.com/345v97.jpg", description: "A woman screams, a cat sits in front of a dish. Sarcasm and conflict." },
  { title: "Drake chooses", image: "https://i.imgflip.com/30b1gx.jpg", description: "Drake rejects the top and approves the bottom - comparison of options." },
  { title: "Steven Crowder", image: "https://i.imgflip.com/24y43o.jpg", description: "Steven Crowder with a sign, inviting you to change your mind." },
  { title: "Bernie Sanders", image: "https://upload.wikimedia.org/wikipedia/en/0/0f/Bernie_Sanders_mittens.jpg", description: "Bernie wearing mittens at the inauguration. Viral meme of 2021." },
  { title: "Expanding Brain", image: "https://i.imgflip.com/1jwhww.jpg", description: "Four panels with an expanding brain - a progression of ideas." },
  { title: "Is this a dove?", image: "https://i.imgflip.com/1o00in.jpg", description: "An anime character points to a butterfly and asks, 'Is that a dove?'" },
  { title: "Two buttons", image: "https://i.imgflip.com/1g8my4.jpg", description: "The man doesn't know which of the two buttons to press." },
  { title: "Disaster girl", image: "https://i.imgflip.com/23ls.jpg", description: "The girl smiles ominously against the backdrop of a burning house." },
  { title: "Left Exit 12 Off Ramp", image: "https://i.imgflip.com/22bdq6.jpg", description: "A car suddenly swerves off the highway toward an exit, representing impulsive decisions." },
  { title: "UNO Draw 25", image: "https://i.imgflip.com/3lmzyx.jpg", description: "UNO player forced to choose between honesty or drawing 25 cards." },
  { title: "Surprised Pikachu", image: "https://i.imgflip.com/2kbn1e.jpg", description: "When something predictable happens but you act surprised." },
  { title: "Gru’s Plan", image: "https://i.imgflip.com/26jxvz.jpg", description: "Gru presents his plan on a board — then realizes the last panel exposes his own failure." },
  { title: "Hide the Pain Harold", image: "https://upload.wikimedia.org/wikipedia/en/a/a4/Hide_the_Pain_Harold_%28András_Arató%29.jpg", description: "Smiling old man hiding inner pain — classic internet legend." },
  { title: "Woman behind math equations", image: "https://images.ladbible.com/resize?type=webp&quality=70&width=3840&fit=contain&gravity=auto&url=https://images.ladbiblegroup.com/v3/assets/blt949ea8e16e463049/blt2ab1805e4fc84d29/64745e5f0a75eb26f7a391ad/maths-meme-lady-bisexual.jpeg", description: "Trying to figure out something complicated with math overlays." },
  { title: "This is fine", image: "https://i.imgflip.com/wxica.jpg", description: "A dog calmly sits in a burning room saying 'This is fine.'" },
  { title: "Success Kid", image: "https://i.imgflip.com/1bhk.jpg", description: "A toddler with a clenched fist celebrating success." }
];
  

const gallery = document.getElementById('gallery');
const showMoreBtn = document.getElementById('showMoreBtn');

let shown = 6;

function renderGallery() {
  gallery.innerHTML = ''; 
  memes.slice(0, shown).forEach(meme => {
    const card = document.createElement('div');
    card.className = 'meme-card';
    card.innerHTML = `
      <img src="${meme.image}" alt="${meme.title}">
      <div class="info">
        <h2>${meme.title}</h2>
        <p>${meme.description}</p>
      </div>
    `;
    gallery.appendChild(card);
  });

  if (shown >= memes.length) {
    showMoreBtn.style.display = 'none';
  }
}

showMoreBtn.addEventListener('click', () => {
  shown += 6;
  renderGallery();
});
renderGallery();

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
  const loginLink = document.querySelector('.nav-link[href="../login/login.html"]');

  if (loggedInUser && loginLink) {
    loginLink.textContent = "Profile";
    loginLink.href = "../login/profile.html"; // link to your profile page
  }
});
  