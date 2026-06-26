# Wanderlust

**A full-stack travel booking platform** for discovering destinations, listing stays, booking rooms, and sharing reviews — built with Node.js, Express, and MongoDB.

[![Node.js](https://img.shields.io/badge/Node.js-22.4.0-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

---

## Overview

Wanderlust is a travel and accommodation booking web application inspired by modern stay marketplaces. Users can browse resorts and stays, filter by category, search by location, book rooms, and leave star-rated reviews. Hosts and admins can create and manage listings with image uploads powered by Cloudinary.

**Repository:** [github.com/raman21072004/wanderlust](https://github.com/raman21072004/wanderlust)

---

## Features

### For Travelers
- Browse all listings with category filters and optional tax display
- Search destinations by title, location, or country
- View detailed listing pages with images, pricing, and reviews
- Book stays with date range and room count validation
- View booking history on a personal profile page
- Leave and manage star-rated reviews on listings

### For Hosts & Admins
- Create, edit, and delete listings (owner-only for edits/deletes)
- Upload listing images to Cloudinary
- Admin-only access to create new destinations
- Server-side validation on all form submissions (Joi)

### Platform
- User registration and login with Passport.js (local strategy)
- Session management with flash notifications
- Role-based access control (user, owner, admin)
- Custom error pages and async error handling
- Responsive UI with Bootstrap, Font Awesome, and Remix Icon

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose |
| **Auth** | Passport.js, passport-local-mongoose |
| **Templating** | EJS, ejs-mate |
| **Validation** | Joi |
| **File Uploads** | Multer, Cloudinary |
| **Session** | express-session, connect-flash |
| **Frontend** | HTML, CSS, JavaScript, Bootstrap 5 |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) `22.4.0` (or compatible)
- [MongoDB](https://www.mongodb.com/) running locally **or** a [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
- [Cloudinary](https://cloudinary.com/) account (for listing image uploads)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/raman21072004/wanderlust.git
   cd wanderlust
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**

   Create a `.env` file in the project root:

   ```env
   ATLAS_DB_URL=mongodb://127.0.0.1:27017/wanderlust
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   ```

   > For production, set `NODE_ENV=production` and use your Atlas connection string for `ATLAS_DB_URL`.

4. **Seed the database** *(optional)*

   Populate sample listings into MongoDB:

   ```bash
   node init/initializeDB.js
   ```

5. **Start the server**
   ```bash
   node app.js
   ```

   The app runs at **http://localhost:8080**

   For development with auto-reload:
   ```bash
   npx nodemon app.js
   ```

---

## Default Admin Account

An admin account can be used to create new listings. Credentials (as configured in the project):

| Field | Value |
|-------|-------|
| Username | `Admin` |
| Email | `admin@gmail.com` |
| Password | `admin@123` |

> Change these credentials before deploying to production.

---

## Project Structure

```
wanderlust/
├── app.js                  # Application entry point
├── cloudConfiguration.js   # Cloudinary & Multer storage setup
├── middleware.js           # Auth, validation & authorization middleware
├── schema.js               # Joi validation schemas
├── controllers/            # Route handler logic
├── models/                 # Mongoose schemas (User, Listing, Review, Booking, Category)
├── routes/                 # Express routers
├── views/                  # EJS templates
├── public/                 # Static assets (CSS, JS)
├── init/                   # Database seed data & scripts
└── utilities/              # Error handling helpers
```

---

## API Routes

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/listings` | Browse all listings |
| `GET` | `/listings/search` | Search listings |
| `POST` | `/listings/apply-filters` | Filter by category / tax |
| `GET` | `/listings/:id` | View listing details |
| `POST` | `/listings/new` | Create listing *(admin)* |
| `PUT` | `/listings/:id/edit` | Update listing *(owner)* |
| `DELETE` | `/listings/:id/delete` | Delete listing *(owner)* |
| `POST` | `/listings/:id/reviews` | Add a review |
| `GET` | `/bookings/book/:id` | Booking form |
| `POST` | `/bookings/book/:id` | Submit booking |
| `GET` | `/user/signup` | Registration page |
| `GET` | `/user/login` | Login page |
| `GET` | `/user/profile/:id` | User profile & bookings |

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `ATLAS_DB_URL` | MongoDB connection string |
| `CLOUD_NAME` | Cloudinary cloud name |
| `CLOUD_API_KEY` | Cloudinary API key |
| `CLOUD_API_SECRET` | Cloudinary API secret |
| `NODE_ENV` | Set to `production` in deployed environments |

---

## Author

**Raman**

- GitHub: [@raman21072004](https://github.com/raman21072004)
- Instagram: [@_.raman.21_](https://instagram.com/_.raman.21_/)

---

## License

This project is licensed under the **ISC License**.

---

<p align="center">
  Crafted with ❤️ for travelers everywhere · <strong>Wanderlust</strong>
</p>
