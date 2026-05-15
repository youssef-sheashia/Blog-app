# React + Vite

# My Blog App

A simple React blog application built with React, React Router, Context API, JSON Server, Axios, and React Hook Form.

Users can:

- Register and Login
- Add posts
- Edit their own posts
- Delete their own posts
- View all blog posts
- Logout

---

# Features

- Authentication using Context API
- LocalStorage login persistence
- Protected UI actions
- CRUD Operations
- React Router navigation
- JSON Server fake backend
- Axios for API requests
- React Hook Form validation
- Responsive UI with TailwindCSS + DaisyUI

---

# Tech Stack

- React
- React Router DOM
- Context API
- Axios
- React Hook Form
- Tailwind CSS
- DaisyUI
- JSON Server

# Installation

Clone the repository:

```bash
git clone YOUR_REPO_LINK
```

Install dependencies:

```bash
npm install
```

---

# Run The Project

Start React:

```bash
npm run dev
```

Start JSON Server:

```bash
npx json-server --watch db.json --port 3000
```

---

# JSON Server Example

```json
{
  "posts": [
    {
      "id": "1",
      "userId": 1,
      "title": "Healthy Lifestyle",
      "image": "https://picsum.photos/300/200?random=7",
      "details": "Mona talks about fitness and healthy habits."
    }
  ],

  "users": [
    {
      "id": 1,
      "name": "Youssef",
      "email": "test@test.com",
      "password": "123456"
    }
  ]
}
```

---

# Authentication Logic

- User data is stored in localStorage
- Context API manages authentication state
- Only logged-in users can:
  - Add posts
  - Edit their own posts
  - Delete their own posts

---

---

# Author

Youssef Sheashia

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
