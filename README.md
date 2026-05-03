# ShopNext. 🚀
### Next-Generation MERN E-Commerce Project

ShopNext is a high-quality, full-stack e-commerce demonstration platform built with the MERN stack. It offers a stunning, high-performance shopping experience with a focus on rich aesthetics, dynamic animations, and seamless user flows. 

> [!NOTE]
> This is a **personal project** created for demonstration and educational purposes. It is not a live store, and no real transactions or shipments will be processed.

---

## ✨ Key Features

### 🛍️ Shopping Experience
- **Cinema-Style Hero Carousel**: Dynamic, visually striking entry point with interactive slides.
- **Advanced Product Variations**: Support for multiple sizes, colors, and types with real-time price updates.
- **Smart Search & Filtering**: Real-time search and category-based filtering for effortless navigation.
- **Persistent Shopping Cart**: Fully functional cart that persists across sessions.
- **Seamless Checkout**: Professional multi-step checkout flow with order summary and shipping details.
- **Dark Mode Support**: Sleek, eye-pleasing dark theme integrated across the entire platform.

### 🛡️ User & Security
- **Secure Authentication**: JWT-based authentication with bcrypt password hashing.
- **User Dashboard**: Track order history, manage profiles, and view order status in real-time.
- **Verified Payments**: Integrated with **Stripe** for secure transactions (supports Test Mode and COD).

### ⚙️ Admin & Management
- **Admin Command Center**: Powerful dashboard to manage products (CRUD), track all orders, and manage users.
- **Image Handling**: Integrated support for product images with graceful fallbacks.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React (Vite), Tailwind CSS, Context API, Lucide React, Axios, Stripe Elements |
| **Backend** | Node.js, Express.js, JWT, bcryptjs |
| **Database** | MongoDB, Mongoose |
| **Payments** | Stripe API (Test Mode), Cash on Delivery (COD) |
| **Icons** | Lucide-React |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16+ recommended)
- **MongoDB** (Local instance or MongoDB Atlas)
- **Stripe Account** (For API keys)

### 1. Installation
Clone the repository and install dependencies for both frontend and backend:
```bash
# Install all dependencies at once from the root
npm run install:all
```

### 2. Environment Configuration
Create a `.env` file in the `backend/` directory with the following variables:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

### 3. Running the Application

#### Option A: Quick Start (Recommended)
Run the project with a single command from the root directory:
```bash
npm run dev
```

#### Option B: Windows Batch Script
Simply double-click the `run_shopnext.bat` file in the root directory. This will automatically bypass PowerShell execution policies and launch both backend and frontend.

#### Option C: Manual Start
**Backend:**
```bash
cd backend
npm run dev
```
**Frontend:**
```bash
cd frontend
npm run dev
```

---

## 📂 Project Structure

```text
├── backend/            # Express.js & Node.js Backend
│   ├── config/         # Database & configurations
│   ├── controllers/    # Route logic handlers
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API endpoints
│   └── middleware/     # Auth & error handling
├── frontend/           # React & Vite Frontend
│   ├── src/
│   │   ├── components/ # Reusable UI components (Header, Footer, Hero)
│   │   ├── context/    # State management (Auth, Theme)
│   │   ├── pages/      # Main views (Home, Cart, Checkout, Admin)
│   │   └── services/   # API communication (Axios)
└── run_shopnext.bat    # Windows launcher script
```

---

## 🔑 Admin Access
To access the Admin Panel:
1. Register a new user account.
2. Open your MongoDB client (e.g., MongoDB Compass).
3. In the `users` collection, set your user's `isAdmin` field to `true`.
4. Refresh the site; you will now see the "Admin" option in the profile menu.

---

Designed with ❤️ as a **Personal Project**.  
© 2026 ShopNext. All Rights Reserved.
