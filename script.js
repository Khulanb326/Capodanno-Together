const target = new Date("2027-01-01T00:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = target - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("countdown").textContent =
    days + " days " + hours + " hours " + minutes + " minutes " + seconds + " seconds";
}

updateCountdown();
setInterval(updateCountdown, 1000);
const dayOfMonth = new Date().getDate();
const hue = 200 + dayOfMonth * 5;

document.documentElement.style.setProperty("--bg", "hsl(" + hue + ", 60%, 15%)");