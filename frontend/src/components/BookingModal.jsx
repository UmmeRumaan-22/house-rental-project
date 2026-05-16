import { useState } from "react";

import axios from "axios";

function BookingModal({ property }) {

  const [checkIn, setCheckIn] =
    useState("");

  const [checkOut, setCheckOut] =
    useState("");

  const [guests, setGuests] =
    useState(1);

  const [paymentStatus, setPaymentStatus] =
    useState("Pending");

  const handleBooking = async () => {

    try {

      const user =
        JSON.parse(
          localStorage.getItem("user")
        );

      const bookingData = {
        propertyId: property.id,
        userId: user.id,
        checkIn,
        checkOut,
        guests,
        totalAmount:
          property.rentPerNight,
        paymentStatus,
      };

      await axios.post(
        "http://localhost:3001/api/bookings/add",
        bookingData
      );

      alert(
        "Booking Successful"
      );

    } catch (err) {
      console.log(err);

      alert("Booking Failed");
    }
  };

  return (
    <div className="booking-box">

      <h2>Book Property</h2>

      <input
        type="date"
        value={checkIn}
        onChange={(e) =>
          setCheckIn(e.target.value)
        }
      />

      <input
        type="date"
        value={checkOut}
        onChange={(e) =>
          setCheckOut(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Guests"
        value={guests}
        onChange={(e) =>
          setGuests(e.target.value)
        }
      />

      <select
        value={paymentStatus}
        onChange={(e) =>
          setPaymentStatus(
            e.target.value
          )
        }
      >
        <option>
          Pending
        </option>

        <option>
          Paid
        </option>
      </select>

      <button
        className="btn"
        onClick={handleBooking}
      >
        Confirm Booking
      </button>

    </div>
  );
}

export default BookingModal;