# Capodanno Together

A multi-page website that helps international students discover how and where to celebrate New Year's Eve in Milan.

The website includes a countdown, a daily Italian fact, practical tips and a concept shop (mock-up) featuring matching beanies, scarves and gloves, so students can recognise each other in the square.

- **Live website:** https://khulanb326.github.io/Capodanno-Together/
- **Presentation:** https://khulanb326.github.io/Capodanno-Together/presentation/presentation.html

## Pages

- Home
- Event
- Getting There
- Tips
- Shop

## Technologies

HTML, CSS (Flexbox, Grid and media queries), JavaScript, Google Fonts and Quarto (Reveal.js).

## Project structure

- `index.html`, `event.html`, `getting-there.html`, `tips.html`, `shop.html`: the five website pages.
- `style.css`: shared styles for all pages.
- `script.js`: JavaScript features, including the countdown, daily fact and daily colour change (used on the home page).
- `images/`: website images.
- `presentation/`: presentation slides (`.qmd` and `.html`).

## Credits

### Images

- `beanie.jpg`: Photo by [Rainier Watch](https://unsplash.com/photos/a-knit-hat-on-a-table-lJ3ODl-WuDs) on Unsplash.
- `scarf.jpg`: Photo by [Victoria Berman](https://unsplash.com/photos/white-textile-on-wooden-plank-nLNimOqmbpg) on Unsplash.
- `gloves.jpg`: Photo by [Ahmadreza Rezaie](https://unsplash.com/photos/cozy-knitted-mittens-and-mugs-on-snow-x5yedveMCbw) on Unsplash.
- `tram.jpg`: Photo by [Mikita Yo](https://unsplash.com/photos/people-walking-on-sidewalk-near-brown-concrete-building-during-daytime-zIG7e6bhZaA) on Unsplash.
- `firework.jpg`: Photo by [Michael Fousert](https://unsplash.com/photos/people-watching-fireworks-at-nighttime-1XgbEO7siqg) on Unsplash.
- `shop.jpg`: Photo by [Shen Wenji](https://unsplash.com/photos/winter-clothing-hanging-on-a-rack-indoors-jBGf9S0hqEM) on Unsplash.
- `duomo.jpg`: Photo by [Luca Volpi](https://commons.wikimedia.org/wiki/File:Duomo_Milano_Natale.jpeg) on Wikimedia Commons.

### Fonts

Playfair Display and Lato, from Google Fonts (Open Font Licence).

### Information sources

- City of Milan: https://www.comune.milano.it
- ATM Milano: https://www.atm.it
- Google Search, used to find information and check the Italian New Year's facts.

**Note:** When I checked on 9 December 2026, the programme for the New Year's Eve event in Piazza del Duomo had not yet been confirmed.

## AI use

**Tool:** Claude (Anthropic AI assistant).

- **HTML:** explained tags and page structure; helped find nesting mistakes and duplicate tags.
- **CSS and design:** explained Flexbox, Grid and CSS variables; suggested improvements to the layout, hero, banners, cards, shop styling and title styles; helped fix duplicated property names.
- **Responsive design:** suggested a media query for smaller screens; I tested it in the browser's mobile view.
- **JavaScript:** explained the Date object and `setInterval()`; helped develop the countdown, daily fact and daily colour features.
- **Daily facts:** suggested ideas for 31 facts. I checked them and rewrote them.
- **Presentation and README:** suggested their structure; I prepared and edited the final content.
- **My own work:** I developed the website concept, planned its structure and created all five pages. I worked on the page content, chose and organised the images, made the visual design decisions and brought the different elements together. I also tested the website, identified issues and made changes to improve its appearance and functionality. I used Claude as a supporting tool throughout the development process and reviewed and adapted its suggestions to meet my project's needs.
  
## Lessons learnt

- I had a problem with image filenames ending in `.jpg.jpg`, which prevented some images from appearing. I fixed the filenames and checked the image paths.
- Some CSS rules were in the wrong place, so I corrected the stylesheet.
- I found and corrected duplicate HTML tags.
- My first design looked crowded, so I changed the layout, spacing and colours to make the sections clearer.
- Some elements did not look right on smaller screens, so I adjusted the font sizes and layout.
- I learned how to organise a website into five pages and connect them using navigation links.
- I gained some experience using GitHub to save my progress and publish my website.
- I learned how to use the W3C HTML Validator. I found an error because an h3 heading came after an h1 heading. I corrected it by changing h3 to h2.

## Licence
MIT