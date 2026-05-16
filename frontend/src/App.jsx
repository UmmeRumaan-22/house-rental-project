import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

import LoginPage from "./components/LoginModal";
import SignupPage from "./components/SignupModal";

import UserDashboard from "./pages/UserDashboard";

import PropertyDetails from "./pages/PropertyDetails";

import AddProperty from "./pages/AddProperty";

import MyBookings from "./pages/MyBookings";

import SavedProperties from "./pages/SavedProperties";

import BookingPage from "./pages/BookingPage";

import ReviewSection from "./components/ReviewSection";

import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={<LoginPage />}
        />

        {/* SIGNUP */}
        <Route
          path="/signup"
          element={<SignupPage />}
        />

        {/* DASHBOARD */}
        <Route
          path="/dashboard"
          element={<UserDashboard />}
        />

        {/* PROPERTY DETAILS */}
        <Route
          path="/property/:id"
          element={<PropertyDetails />}
        />

        {/* BOOKING PAGE */}
        <Route
          path="/booking/:id"
          element={<BookingPage />}
        />

        {/* ADD PROPERTY */}
        <Route
          path="/add-property"
          element={<AddProperty />}
        />

        {/* MY BOOKINGS */}
        <Route
          path="/my-bookings"
          element={<MyBookings />}
        />

        {/* SAVED PROPERTIES */}
        <Route
          path="/saved-properties"
          element={<SavedProperties />}
        />

        {/* REVIEWS */}
        <Route
          path="/reviews"
          element={<ReviewSection />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;