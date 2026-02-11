# Vjs Edit - Graphic Design Portfolio

A premium, responsive portfolio website built with HTML, CSS, and JavaScript. Includes a client-side Admin Panel for managing design content.

## Features
- **Modern UI**: Dark mode with neon accents and glassmorphism effects.
- **Dynamic Gallery**: Filterable portfolio for Stickers, Posters, Logos, and Banners.
- **Admin Panel**: Add, edit, and delete designs directly in the browser.
- **Responsive**: Fully optimized for mobile and desktop devices.
- **SEO Friendly**: Semantic HTML and meta tags included.

## Project Structure
- `index.html`: Main landing page for customers.
- `admin.html`: Admin dashboard for managing content.
- `style.css`: Global styles and animations.
- `script.js`: Logic for the main website (gallery rendering, filtering).
- `admin.js`: Logic for the admin panel (authentication, CRUD operations).
- `data.js`: The "database" file containing the initial design data.

## Usage Guide

### 1. Customer View
Open `index.html` in your browser to view the portfolio.

### 2. Admin Panel
Open `admin.html` to manage content.
- **Login Password**: `admin123`
- **Add Design**: Use the form to add new items.
- **Save Changes**:
    1. Make your changes in the Admin Panel.
    2. Click the "Copy Data for Update" button.
    3. Open `data.js` in a text editor.
    4. Paste the copied content to replace the existing code.
    5. Save `data.js`.

## Customization
- **Images**: Ensure image URLs are valid (e.g., Unsplash or local paths).
- **Colors**: Edit CSS variables in `style.css` (`:root`) to change the theme.

## Deployment
To make the site live:
1. Upload this folder to huge hosting provider like Netlify or GitHub Pages.
2. Ensure `index.html` is in the root directory.
