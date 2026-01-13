# 💬 Chat Application

A full-stack real-time chat application built using modern web technologies. Users can register, login, and communicate with each other instantly using live messaging.

---

## 🚀 Features
- 🔐 User Authentication (Login / Register)
- 💬 Real-time messaging using Socket.io
- 📦 MongoDB database for storing users and messages
- ⚡ Fast and responsive UI
- 🌐 REST API backend

---

## 🛠️ Tech Stack
**Frontend:**
- React / Vite
- HTML, CSS, JavaScript

**Backend:**
- Node.js
- Express.js
- Socket.io
- MongoDB Atlas

---

## 📂 Project Structure
```
Chat_app/
 ├── client   # Frontend
 └── server   # Backend
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/chat-app.git
cd chat-app
```

### 2️⃣ Install dependencies

Frontend:
```bash
cd client
npm install
```

Backend:
```bash
cd server
npm install
```

---

### 3️⃣ Environment Variables

Create a `.env` file inside the `server` folder:

```env
MONGODB_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secret_key
```

---

### 4️⃣ Run the project locally

Backend:
```bash
cd server
npm start
```

Frontend:
```bash
cd client
npm run dev
```

Open browser:
```
http://localhost:5173
```

---

## 🌍 Deployment
- Frontend deployed on **Vercel**
- Backend deployed on **Render**

---

## 🤝 Contributing
Pull requests are welcome. For major changes, please open an issue first.

---

## 📄 License
This project is open-source.
