# Nexus

**AI summit event page**

[![Live demo](https://img.shields.io/badge/Live_demo-open-2ea44f?style=for-the-badge)](https://zhkaa.github.io/nexus/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[![Nexus on desktop](docs/desktop.png)](https://zhkaa.github.io/nexus/)

## About

A one-page site for a fictional AI conference: agenda, speakers, reviews, tickets and registration.
Built from a Figma design without frameworks or a build step.

**Demo:** https://zhkaa.github.io/nexus/

## Features

- Live countdown to the date set in the markup
- Testimonials slider
- Agenda, speakers and ticket options
- Mobile menu
- Forms with native validation, ready to send JSON to a backend
- Responsive layout from phones to wide monitors
- Respects `prefers-reduced-motion`

## Screenshots

### Mobile

![Mobile version](docs/mobile.png)

<details>
<summary><b>Full page</b></summary>

![Full page](docs/full-page.jpg)

</details>

## Tech

- Semantic HTML5
- CSS custom properties, Grid and Flexbox, BEM naming
- Vanilla JavaScript, one small file per component
- Local fonts: Syne

## Structure

```
nexus/
├── index.html
├── css/
│   ├── main.css        entry point, imports the rest
│   ├── base/           variables, reset, fonts, typography
│   ├── layout/         header, footer, container
│   ├── components/     buttons, cards, forms
│   └── sections/       one file per page section
├── js/components/      one file per interactive component
├── assets/             fonts, icons, images
└── docs/               screenshots for this README
```

## Run locally

```bash
git clone https://github.com/zhkaa/nexus.git
```

Open `index.html` in a browser. Nothing to install.

To make the forms send data, put the address of your backend into `data-endpoint` in `index.html`.
In the demo nothing is sent.

## Credits

Design: “Nexus – AI Event Landing Page” from Figma Community.
The company, people and texts on the page are fictional demo content.
