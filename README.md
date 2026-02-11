# Hadaf Raqi

Hadaf Raqi is a clean, easy-to-use currency exchange website for a Dubai shop. It shows live-style board rates, favorites, a converter, and rate history, plus a staff sign-in page to update buy and sell values locally. Built with HTML, CSS, and vanilla JS for clarity and speed. Responsive layout, search and sort tools, and a gentle history chart today.

## Features
- Rates board with search, sorting, and favorites saved in localStorage
- Instant currency converter with input validation
- Admin page to update rates and save them locally
- Rate history saved for up to 30 days with a simple chart
- Mobile-friendly layout with calm colors and gentle transitions
- Staff access gate with account name and password

## Screenshots
![Rates Board](screenshots/rates-board.svg)
![Converter](screenshots/converter.svg)
![Admin](screenshots/admin.svg)
![History](screenshots/history.svg)

## How To Run Locally
1. Open the folder in VS Code or your editor.
2. Use a simple local server:

```bash
python3 -m http.server
```

3. Visit http://localhost:8000/hadaf-raqi/ in your browser.

## Data Source
This project uses default rates stored in js/data.js. Rates can also be updated through the Admin page, which saves new values in localStorage. You can replace the defaults with a public exchange-rate API if needed.

### Admin Gate
The admin page uses an account name and password configured in js/admin-auth.js. Change the ACCOUNT_NAME and PASSWORD values there.

## Deployment
- GitHub Pages: Push the hadaf-raqi folder to a GitHub repo and enable Pages.
- Netlify: Drag and drop the hadaf-raqi folder into Netlify Deploy or connect the repo.
