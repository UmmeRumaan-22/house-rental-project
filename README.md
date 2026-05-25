Project Description

A full stack  property booking website where users can:
* Signup/Login
* Upload Properties
* Search Properties
* Book Properties
* Save Properties
* Give Reviews & Ratings.

BACKEND FOLDER STRUCTURE
backend/
│
├── config/
│   └── db.js
│
├── routes/
│   ├── authRoutes.js
│   ├── propertyRoutes.js
│   ├── bookingRoutes.js
│   ├── reviewRoutes.js
│   └── tourRoutes.js
│
├── uploads/
│
├── .env
├── app.js
└── package.json

FRONTEND FOLDER STRUCTURE
frontend/src/
│
├── components/
│   ├── Navbar.jsx
│   ├── LoginModal.jsx
│   ├── SignupModal.jsx
│   ├── ReviewSection.jsx
│   ├── BookingModal.jsx
│   └── TourScheduler.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── UserDashboard.jsx
│   ├── PropertyDetails.jsx
│   ├── AddProperty.jsx
│   ├── MyBookings.jsx
│   ├── SavedProperties.jsx
│   └── Reviews.jsx
│
├── App.jsx
├── App.css
└── main.jsx

* Frontend Setup
Go to frontend folder run these commands one by one

cd frontend
npm install
npm install react-router-dom axios bootstrap react-bootstrap react-icons firebase
npm run dev

* Backend Setup
Go to backend folder run these commands one by one

cd backend
npm install
npm install express cors dotenv mysql2 bcryptjs jsonwebtoken multer nodemon
npm run dev
