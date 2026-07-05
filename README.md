# LotusReads - Book Store Website

LotusReads is a responsive book store website built using React.js. It allows users to sign up, log in, explore books, view categories, add books to favorites, add books to cart, and read book summaries.

## Features

* User Signup and Login
* Data stored using LocalStorage
* Home page with book slider
* Book cards with title, author, rating, category, and price
* Add books to Favorites
* Add books to Cart
* Category-wise book filtering
* Book details page with summary and lessons
* Book of the Month section
* Search books by title, author, or category
* Light and Dark mode
* Responsive design for mobile and desktop

## Technologies Used

* React.js
* React Router DOM
* Tailwind CSS
* JavaScript
* LocalStorage
* React Icons
* Swiper.js
* Framer Motion

## Pages

* Signup Page
* Login Page
* Home Page
* Books Page
* Categories Page
* Favorite Books Page
* Cart Page
* Book Details Page
* Book of the Month Page
* Contact Page

## Project Flow

1. User opens the website.
2. User creates an account on the Signup page.
3. User details are stored in LocalStorage.
4. User logs in using email and password.
5. After login, user is redirected to the Home page.
6. User can browse books, add books to favorites, add books to cart, and view book details.

## Installation

```bash
npm create vite@latest book-website
cd book-website
npm install
npm install react-router-dom
npm install swiper
npm install react-icons
npm install framer-motion
npm run dev
```

## Folder Structure

```text
book-website/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── BookCard.jsx
│   │   └── Slider.jsx
│   ├── pages/
│   │   ├── Signup.jsx
│   │   ├── Login.jsx
│   │   ├── Home.jsx
│   │   ├── Books.jsx
│   │   ├── Categories.jsx
│   │   ├── Favorites.jsx
│   │   ├── Cart.jsx
│   │   ├── BookDetails.jsx
│   │   └── Contact.jsx
│   ├── data/
│   │   └── books.js
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## LocalStorage Keys Used

```text
users
currentUser
favorites
cart
theme
```
## Project Output

After completing this project, the website will include a login system, book slider, book cards, favorites page, cart page, category page, book details page, contact page, responsive design, and LocalStorage data handling.
