# Personal-Library-Management-Web-App
A full-stack Personal Library Manager application built using the MERN stack (MongoDB, Express, React, Node.js) with Vite and Tailwind CSS on the frontend. Users can search for books, manage their personal library, and authenticate securely.
Below is a **clean, professional README.md** you can copy-paste directly into your project root.
It’s written exactly like a **real MERN project README** (good for learning, interviews, or submission).

---


## Tech Stack

### Frontend

* **React** (with Vite)
* **React Router**
* **Tailwind CSS**
* **Axios**
* **Radix UI / shadcn-style components**

### Backend

* **Node.js**
* **Express**
* **MongoDB** (via Mongoose)
* **JWT Authentication**
* **bcrypt**

---

## Dependencies

### Frontend Dependencies (`client/package.json`)

Install automatically via `npm install`, includes:

* react
* react-dom
* react-router-dom
* axios
* tailwindcss
* postcss
* autoprefixer
* lucide-react
* radix-ui components
* clsx
* tailwind-merge

---

### Backend Dependencies (`server/package.json`)

Install automatically via `npm install`, includes:

* express
* mongoose
* jsonwebtoken
* bcryptjs
* cors
* dotenv
* nodemon (dev dependency)

---

## Environment Variables

Create a `.env` file inside the **server/** folder.

### Required Environment Variables

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
```

### Example

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/personal_library
JWT_SECRET=myjwtsecret123
```

---

## How to Run the App Locally

### 1️.Clone the repository

```bash
git clone https://github.com/your-username/personal-library-manager.git
cd personal-library-manager
```

---

### 2️.Start the Backend

```bash
cd server
npm install
npm run dev
```

Backend will run at:

```
http://localhost:5000
```

---

### 3️.Start the Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

## Running Both Together (Optional)

You must run **client and server in separate terminals**.

---

## Architectural Decisions

### Frontend Architecture

* **Vite** chosen for faster development and instant HMR
* **React Router** used for client-side routing
* **Context API** used for authentication state management
* **Tailwind CSS** for utility-first, responsive UI
* UI components structured into reusable components

### Backend Architecture

* **REST API** design using Express
* **JWT-based authentication** for secure login/signup
* **MongoDB** used for flexible document-based storage
* **MVC-style separation** (routes, controllers, models)
* Middleware used for authentication and error handling

---

## Authentication Flow

1. User logs in / signs up
2. Server returns JWT
3. Token stored in `localStorage`
4. Protected routes validated via middleware
5. Frontend uses Context API to track auth state

---

## Features

* User authentication (Login / Signup)
* Book search (external API)
* Add / remove books from personal library
* Protected routes
* Responsive UI
* Persistent authentication

---

## Future Improvements

* Book categories & status tracking
* Pagination & filtering
* User profile page
* Deployment (Render / Vercel)

---

