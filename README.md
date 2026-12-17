# Delicious Kitchen

A lightweight, responsive food-ordering demo built with plain HTML, CSS, and JavaScript. Browse the menu, search and filter dishes, add items to your cart, and try the simulated checkout.

## Features

- Responsive layout for desktop and mobile
- Menu search by dish name or description
- Category filtering
- Shopping cart with quantity controls and a running total
- Simulated order placement
- About and Contact sections
- No external images or dependencies; food emojis keep the page usable offline

## Run locally

No installation or build step is required.

1. Download or clone this project.
2. Open `index.html` in a browser.

Alternatively, start a local server from the project directory:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

In VS Code, you can also open the folder and use the Live Server extension.

## Project files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, menu items, and site content |
| `style.css` | Visual design, layout, and responsive styles |
| `script.js` | Menu filtering, cart updates, and simulated checkout |

## Notes

- Cart contents are kept in memory and reset when the page is refreshed.
- Checkout is a front-end demonstration; no payment or order is sent to a server.
- The Contact section opens the visitor's default email app.
