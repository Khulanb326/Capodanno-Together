

// 1. COUNTDOWN

const newYear = new Date("2027-01-01T00:00:00+01:00");

function countdown() {
  const now = new Date();
  const secondsLeft = Math.floor((newYear - now) / 1000);

  if (secondsLeft <= 0) {
    document.getElementById("countdown").textContent =
      "Happy New Year 2027!";
    return;
  }

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  document.getElementById("countdown").textContent =
    days + " days " + hours + " hours " +
    minutes + " minutes " + seconds + " seconds";
}

countdown();
setInterval(countdown, 1000);

// 2. DAILY FACT (fact number = day of the month)

const facts = [
  "Capodanno means New Year's Day in Italian.",
  "Panettone, the famous Christmas cake, comes from Milan.",
  "Pandoro comes from Verona and is panettone's famous rival.",
  "Tombola is an Italian version of bingo, played with family at Christmas.",
  "Presepi, or nativity scenes, appear in churches, shops and homes.",
  "Torrone, a sweet nougat, is a popular Italian Christmas treat.",
  "On 7 December Milan celebrates Sant'Ambrogio, its patron saint, and La Scala opens its season.",
  "8 December is a public holiday in Italy, and many families put up their Christmas tree around then.",
  "In the Galleria Vittorio Emanuele II, people spin on the bull mosaic for luck.",
  "Milan's Oh Bej! Oh Bej! Christmas market starts around Sant'Ambrogio.",
  "Auguri! means best wishes in Italian.",
  "Mezzanotte means midnight in Italian.",
  "On 13 December, Santa Lucia brings gifts to children in parts of northern Italy.",
  "Many Italian cities hold concerts in their main squares on New Year's Eve.",
  "Buoni propositi is the Italian expression for New Year's resolutions.",
  "At midnight, many Italians toast with spumante, Italian sparkling wine.",
  "Lombardy, Milan's region, makes the sparkling wine Franciacorta.",
  "Cotechino and zampone are pork specialities served with lentils.",
  "The Italian countdown: dieci, nove, otto, sette, sei, cinque, quattro, tre, due, uno!",
  "Italians eat lentils at midnight because they look like little coins.",
  "Wearing red underwear on New Year's Eve is a popular good-luck tradition.",
  "The festive season ends on 6 January with the Befana, a kind witch with sweets.",
  "Some Italians attend midnight Mass, the Messa di mezzanotte.",
  "Christmas Eve is called la Vigilia, and many families eat fish.",
  "Buon Natale! means Merry Christmas.",
  "Santo Stefano, 26 December, is a public holiday in Italy.",
  "Buon anno! means Happy New Year in Italian.",
  "Fireworks are called botti, and many cities limit them for safety.",
  "1 January is a public holiday, so most shops are closed.",
  "The big dinner on 31 December is called the cenone di San Silvestro.",
  "31 December is la notte di San Silvestro, named after Pope Sylvester I."
];

const today = new Date().getDate();
document.getElementById("daily-fact").textContent = facts[today - 1];


// 3. DAILY COLOUR

const colours = ["#e8c45b", "#e9a86c", "#dca6a6", "#a8b8d5", "#b9a2d0", "#8eb8a1", "#e0b5a0"];

document.documentElement.style.setProperty("--gold", colours[today % colours.length]);