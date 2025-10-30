# Optiwise - Full-Stack E-commerce Platform

![Optiwise](https://user-images.githubusercontent.com/your-github-id/your-repo-id/your-image-id.png) <!-- Optional: Add a nice banner or screenshot of your app -->

Welcome to **Optiwise**, a modern, clean, and performant full-stack e-commerce website built with the MERN stack (MongoDB, Express.js, React, Node.js) and powered by Next.js on the frontend. This project is inspired by sites like [optiwise.co.in](https://optiwise.co.in/) and aims to provide a seamless shopping experience.

**Live Demo:** [https://optiwise-demo.vercel.app](https://optiwise-demo.vercel.app) <!-- TODO: Replace with your deployment link -->

---

## ✨ Features

*   **Modern UI/UX:** Clean, responsive, and user-friendly design built with Tailwind CSS and Radix UI.
*   **Product Catalog:** Browse, search, and filter through a wide range of products.
*   **User Authentication:** Secure user registration and login functionality.
*   **Shopping Cart:** A persistent and easy-to-use cart to manage items.
*   **Full-Stack Architecture:** Built with a separate Node.js/Express backend and a Next.js frontend.
*   **SEO Optimized:** Server-side rendering with Next.js for better search engine visibility.
*   **Theme Switching:** Light and Dark mode support using `next-themes`.

---

## 🛠️ Tech Stack

This project is built using a modern and robust technology stack:

*   **Frontend:**
    *   **Next.js** - React framework for server-side rendering and static site generation.
    *   **React** - A JavaScript library for building user interfaces.
    *   **Tailwind CSS** - A utility-first CSS framework for rapid UI development.
    *   **Radix UI** & **shadcn/ui** - For accessible and unstyled UI components.

*   **Backend:**
    *   **Node.js** - JavaScript runtime environment.
    *   **Express.js** - Minimalist web framework for Node.js.

*   **Database:**
    *   **MongoDB** - NoSQL database for storing product and user data.
    *   **Mongoose** - Object Data Modeling (ODM) library for MongoDB and Node.js.

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   Node.js (v18 or later)
*   npm or yarn
*   MongoDB (local instance or a cloud-based one like MongoDB Atlas)

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/nikhilpatel2004/Optiwise-Smart-Ecommerce-Solutions.git
    cd Optiwise-Smart-Ecommerce-Solutions
    ```

2.  **Install dependencies:**
    This project might be a monorepo with a `frontend` and `backend` folder, or have them combined. Assuming they are separate:
    ```sh
    # Install backend dependencies
    cd backend
    npm install

    # Install frontend dependencies
    cd ../frontend
    npm install
    ```
    If it's a single `package.json` in the root, just run `npm install` there.

3.  **Set up Environment Variables:**
    Create a `.env.local` file in both the `frontend` and `backend` directories. You can use the `.env.example` file as a template.

    **Backend (`/backend/.env.local`):**
    ```env
    MONGODB_URI=your_mongodb_connection_string
    JWT_SECRET=your_super_secret_jwt_key
    PORT=5000
    ```

    **Frontend (`/frontend/.env.local`):**
    ```env
    NEXT_PUBLIC_API_URL=http://localhost:5000/api
    ```

4.  **Run the development servers:**
    You'll need two terminals to run the backend and frontend concurrently.

    **In the first terminal (from the `/backend` directory):**
    ```sh
    npm run dev
    ```

    **In the second terminal (from the `/frontend` directory):**
    ```sh
    npm run dev
    ```

5.  **Open your browser** and navigate to `http://localhost:3000`.

---

## 📜 Available Scripts

In the `package.json` for the frontend, you will find the following scripts:

*   `npm run dev`: Starts the Next.js development server.
*   `npm run build`: Builds the application for production.
*   `npm run start`: Starts a production server.
*   `npm run lint`: Runs ESLint to check for code quality issues.

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE.md file for details.