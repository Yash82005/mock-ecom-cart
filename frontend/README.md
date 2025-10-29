# 🛍️ Mock E-Com Cart — Vibe Commerce Internship Assignment

Thank you for reviewing my assignment submission 😊

This project is built as part of the **Full Stack Coding Assignment: Mock E-Com Cart** for Vibe Commerce screening.

---

## 📌 Assignment Overview

Build a basic full-stack shopping cart app that supports:

- Adding/removing cart items
- Calculating totals
- Mock checkout (no real payments)

This application demonstrates core e-commerce flows including UI, API, and DB integration ✅

---

## 🛠️ Tech Stack

| Layer | Technology |
|------|------------|
| Frontend | React.js + Axios |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| APIs | REST API architecture |

---

## ✅ Requirements Completed

### 🔹 Backend APIs (100% ✅)
| API | Status |
|-----|--------|
| GET /api/products → 5–10 mock products | ✅ Done |
| POST /api/cart → Add {productId, qty} | ✅ Done |
| DELETE /api/cart/:id → Remove item | ✅ Done |
| GET /api/cart → Get cart + total | ✅ Done |
| POST /api/checkout → Clear cart & return receipt + timestamp | ✅ Done |

---

### 🔹 Frontend (100% ✅)
✅ Products grid with **Add to Cart**  
✅ Cart view with **Qty, Price, Remove, Total**  
✅ Checkout with **Name + Email**  
✅ Modal/Alert receipt info  
✅ Fully responsive design  

---

## ⭐ Bonus Features Completed

| Bonus Feature | Status |
|--------------|--------|
| DB persistence via MongoDB | ✅ Done |
| Error handling (empty cart, missing fields, product not found) | ✅ Done |

🚧 Fake Store API Integration → optional & currently **not implemented**

---

## 📸 Screenshots

> Screenshots are included inside the **/screenshots** folder



## 🚀 How to Run Locally

### ✅ 1️⃣ Backend Setup
```sh
cd backend
npm install
npm start
