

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
  "Panettone, the famous Christmas cake, originated in Milan.",
  "Pandoro comes from Verona and is panettone's famous rival.",
  "Tombola is a traditional Italian number game, similar to bingo, often played at Christmas.",
  "Presepi, or nativity scenes, appear in churches, shops and homes.",
  "Torrone, a sweet nougat, is a popular Italian Christmas treat.",
  "On 7 December Milan celebrates Sant'Ambrogio, its patron saint, and La Scala traditionally opens its season.",
  "8 December is a public holiday in Italy, and many families put up their Christmas tree around this date.",
  "In the Galleria Vittorio Emanuele II, people spin on the bull mosaic for good luck.",
  "Milan's Oh Bej! Oh Bej! Christmas market takes place around Sant'Ambrogio.",
  "Auguri! means best wishes in Italian.",
  "Mezzanotte means midnight in Italian.",
  "On 13 December, Santa Lucia brings gifts to children in parts of northern Italy.",
  "Many Italian cities hold concerts in their main squares on New Year's Eve.",
  "Pomegranates are considered symbols of wealth, good luck and fertility in Italian New Year's traditions.",
  "Cotechino is a traditional pork sausage from northern Italy, especially associated with Modena. It is often eaten with lentils on New Year's Eve.",
  "In Naples and parts of southern Italy, people eat 12 grapes at midnight, one for each month of the coming year. This tradition comes from Spain.",
  "In ancient Rome, people exchanged gifts of coins and money during the New Year period, hoping for wealth and prosperity.",
  "The Italian countdown: dieci, nove, otto, sette, sei, cinque, quattro, tre, due, uno!",
  "Italians eat lentils at midnight because they look like little coins and symbolise wealth.",
  "Some Italians wear red underwear on New Year's Eve because red is believed to bring good luck.",
  "The festive season ends on 6 January with the Befana, a kind witch who brings sweets to children.",
  "Some Italians attend midnight Mass, called Messa di mezzanotte.",
  "Christmas Eve is called la Vigilia, and many Italian families traditionally eat fish.",
  "Buon Natale! means Merry Christmas.",
  "Santo Stefano, 26 December, is a public holiday in Italy.",
  "Buon anno! means Happy New Year in Italian.",
  "In Italian, botti means firecrackers or loud bangs, while fireworks are called fuochi d'artificio.",
  "1 January is a public holiday in Italy, so many shops are closed.",
  "The big dinner on 31 December is called the cenone di San Silvestro.",
  "31 December is called la notte di San Silvestro, named after Pope Sylvester I."
];


const today = new Date().getDate();
document.getElementById("daily-fact").textContent = facts[today - 1];


// 3. DAILY COLOUR

const colours = ["#e8c45b", "#e9a86c", "#dca6a6", "#a8b8d5", "#b9a2d0", "#8eb8a1", "#e0b5a0"];

document.documentElement.style.setProperty("--gold", colours[today % colours.length]);