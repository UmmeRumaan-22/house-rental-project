import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import axios from "axios";

import {
  Container,
  Card,
  Form,
  Button,
} from "react-bootstrap";

function BookingPage() {

  const { id } = useParams();

  const [property, setProperty] =
    useState(null);

  const [checkIn, setCheckIn] =
    useState("");

  const [checkOut, setCheckOut] =
    useState("");

  const [guests, setGuests] =
    useState(1);

  useEffect(() => {
    fetchProperty();
  }, []);

  const fetchProperty = async () => {

    const res = await axios.get(
      `http://localhost:3001/api/property/${id}`
    );

    setProperty(res.data);
  };

  const handleBooking = async (e) => {

    e.preventDefault();

    const user =
      JSON.parse(
        localStorage.getItem("user")
      );

    if (!user) {

      alert("Please Login First");

      return;
    }

    const bookingData = {

      propertyId: property.id,

      userId: user.id,

      checkIn,

      checkOut,

      guests,

      totalAmount:
        property.rentPerNight,

      paymentStatus: "Paid",
    };

    await axios.post(
      "http://localhost:3001/api/booking",
      bookingData
    );

    // REMOVE DUPLICATES
    let existingBookings =
      JSON.parse(
        localStorage.getItem(
          "myBookings"
        )
      ) || [];

    const alreadyBooked =
      existingBookings.find(
        (item) =>
          item.propertyId ===
          property.id
      );

    if (!alreadyBooked) {

      existingBookings.push({

        propertyId:
          property.id,

        propertyType:
          property.propertyType,

        city:
          property.city,

        image:
          property.image,

        rentPerNight:
          property.rentPerNight,

        checkIn,

        checkOut,

        guests,
      });

      localStorage.setItem(
        "myBookings",
        JSON.stringify(
          existingBookings
        )
      );
    }

    alert(
      "Booking Successful"
    );
  };

  if (!property) {
    return <h2>Loading...</h2>;
  }

  return (

    <div className="bookings-page">

      <Container className="py-5">

        <Card className="p-5 shadow-lg">

          <h2 className="mb-4">
            Book Property
          </h2>

          <img
            src={`http://localhost:3001/uploads/${property.image}`}
            alt=""
            className="img-fluid rounded mb-4"
            style={{
              height: "300px",
              objectFit: "cover",
            }}
          />

          <h3>
            {property.propertyType}
          </h3>

          <p>
            ₹
            {property.rentPerNight}
          </p>

          <Form onSubmit={handleBooking}>

            <Form.Group className="mb-3">

              <label>
                Check In
              </label>

              <Form.Control
                type="date"
                value={checkIn}
                onChange={(e) =>
                  setCheckIn(
                    e.target.value
                  )
                }
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <label>
                Check Out
              </label>

              <Form.Control
                type="date"
                value={checkOut}
                onChange={(e) =>
                  setCheckOut(
                    e.target.value
                  )
                }
              />

            </Form.Group>

            <Form.Group className="mb-4">

              <label>
                Guests
              </label>

              <Form.Control
                type="number"
                value={guests}
                onChange={(e) =>
                  setGuests(
                    e.target.value
                  )
                }
              />

            </Form.Group>

            <Button
              type="submit"
              variant="success"
              className="w-100"
            >
              Confirm Booking
            </Button>

          </Form>

        </Card>

      </Container>

    </div>
  );
}

export default BookingPage;