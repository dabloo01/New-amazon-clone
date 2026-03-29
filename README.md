# 🛒 Amazon Clone (Full Stack E-Commerce App)

A full-stack Amazon-like e-commerce web application built using modern technologies.
This project includes product browsing, cart functionality, authentication, and a scalable backend connected to a PostgreSQL database.

---

## 🚀 Tech Stack

### 🎨 Frontend

* ⚛️ React (Vite)
* 🎨 Tailwind CSS
* 🔗 Axios
* 🔐 Clerk Authentication

### ⚙️ Backend

* 🟢 Node.js
* 🚀 Express.js
* 🐘 PostgreSQL (Render/Neon)

### ☁️ Deployment

* 🌐 Frontend: Vercel
* 🖥️ Backend: Vercel / Render
* 🗄️ Database: PostgreSQL (Render/Neon)

---

## ✨ Features

* 🛍️ Browse products by category (Mobiles, Electronics, Fashion, Books, etc.)
* 🔍 Dynamic product rendering from PostgreSQL database
* 🛒 Add to cart functionality
* 🔐 Secure authentication using Clerk
* ⚡ Fast UI with Vite + Tailwind CSS
* 🌐 Fully deployed full-stack application

---

## 📂 Project Structure

```
amazon-clone
├── client        # React Frontend (Vite + Tailwind)
├── backend       # Node.js + Express API
└── README.md
```

---

## ⚙️ Environment Variables

### 🔧 Backend (.env)

```
DB_USER=your_db_user
DB_HOST=your_db_host
DB_NAME=your_db_name
DB_PASSWORD=your_db_password
DB_PORT=5432
FRONTEND_URL=https://your-frontend.vercel.app
NODE_ENV=production
```

---

### 🌐 Frontend (.env)

```
VITE_API_URL=https://your-backend-url.vercel.app
```

---

## 🛠️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/amazon-clone.git
cd amazon-clone
```

---

### 2️⃣ Setup Backend

```bash
cd backend
npm install
npm run dev
```

---

### 3️⃣ Setup Frontend

```bash
cd client
npm install
npm run dev
```

---

## 🧪 API Endpoints

| Method | Endpoint      | Description              |
| ------ | ------------- | ------------------------ |
| GET    | /api/products | Fetch all products       |
| POST   | /api/cart     | Add product to cart      |
| GET    | /api/health   | Check server & DB status |

---

## 🗄️ Database

* PostgreSQL is used to store product data
* Products are fetched dynamically via backend APIs
* Tables include:

  * `products`
  * `cart`

---

## 🔐 Authentication

* Implemented using **Clerk**
* Provides secure login/signup functionality
* Easily scalable for production

---

## 🌍 Deployment

* **Frontend** deployed on Vercel
* **Backend** deployed on Vercel/Render
* **Database** hosted on Render PostgreSQL

---

## 📸 Screenshots (Optional)

*Add your project screenshots here*

---

## 🤝 Contributing

Contributions are welcome!
Feel free to fork this repo and submit a pull request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Dabloo Kumar**
📧 Email: [dablookr8434@gmail.com]
🔗 GitHub: https://github.com/dabloo01/amazon-clone-final

---

## ⭐ Show your support

If you like this project, please ⭐ the repository!
