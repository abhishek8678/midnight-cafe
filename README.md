# ☕ Midnight Cafe

A modern, full-stack food ordering and e-commerce application designed for a cafe, built using the MERN stack (MongoDB, Express.js, React, Node.js). It provides a seamless user experience for browsing products, managing a cart, and securely processing orders.

## ✨ Features

- **User Authentication**: Secure signup and login using Firebase Authentication and JSON Web Tokens (JWT).
- **Product Menu**: Browse a categorized catalog of cafe items (coffee, tea, desserts, food) with detailed descriptions, sizes, and pricing.
- **Cart & Checkout**: Interactive shopping cart with persistent state and an intuitive checkout process.
- **Admin Dashboard**: (If applicable) Manage products, view orders, and manage inventory.
- **Image Management**: Seamless upload and management of product images using Cloudinary.
- **Responsive Design**: Mobile-first, highly responsive user interface.

## 💻 Tech Stack

### Frontend (Client)
- **Framework**: React 19 (built with Vite)
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives & Lucide React icons
- **State Management**: Redux Toolkit & React-Redux
- **Routing**: React Router DOM (v7)
- **Form Handling & Validation**: React Hook Form with Zod
- **Data visualization**: Recharts
- **Firebase**: For handling client-side authentication mechanisms.

### Backend (Server)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Object modeling via Mongoose)
- **Authentication**: Firebase Admin SDK & JWT (JSON Web Tokens)
- **File Uploads**: Cloudinary integration for handling product image storage.
- **Security**: bcrypt (password hashing), cors.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB account/cluster or local MongoDB instance
- Firebase project (for Authentication credentials)
- Cloudinary account (for image uploads)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/abhishek8678/midnight-cafe.git
   cd midnight-cafe
   ```

2. **Setup the Backend:**
   ```bash
   cd server
   npm install
   ```

3. **Setup the Frontend:**
   ```bash
   cd ../client
   npm install
   ```

### Environment Variables

**Backend (`server/.env`)**
Create a `.env` file in the `server` directory and add the following keys:
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

# Cloudinary Setup
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
*Note: You will also need to place your Firebase Admin SDK service account key as a `.json` file in the `server/` directory and appropriately link it in your backend configuration.*

**Frontend (`client/.env`)**
Create a `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

### Running the Application

1. **Start the Express Server:**
   ```bash
   cd server
   npm start
   ```

2. **Start the React Development Server:**
   ```bash
   cd client
   npm run dev
   ```

The application will now be running concurrently. Open your browser and navigate to `http://localhost:5173`.
