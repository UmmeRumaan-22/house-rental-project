import { useEffect, useState } from "react";

import axios from "axios";

import {
  Container,
  Card,
  Row,
  Col,
} from "react-bootstrap";

function MyBookings() {

  const [bookings, setBookings] =
    useState([]);

  useEffect(() => {

    fetchBookings();

  }, []);

  const fetchBookings = async () => {

    try {

      const user =
        JSON.parse(
          localStorage.getItem("user")
        );

      if (!user) {
        return;
      }

      const res = await axios.get(
        `http://localhost:3001/api/booking/user/${user.id}`
      );

      setBookings(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  return (

    <div className="bookings-page">

      <Container>

        <h1 className="page-title">
          My Bookings
        </h1>

        <Row>

          {bookings.length === 0 ? (

            <h3 className="text-white">
              No Bookings Found
            </h3>

          ) : (

            bookings.map((item) => (

              <Col md={4} key={item.id}>

                <Card className="property-card p-3 mb-4">

                  <img
                    src={`http://localhost:3001/uploads/${item.image}`}
                    alt=""
                    className="saved-img"
                  />

                  <h3>
                    {item.propertyType}
                  </h3>

                  <p>
                    📍 {item.city}
                  </p>

                  <p>
                    ₹ {item.rentPerNight}
                  </p>

                  <p>
                    Check In:
                    {" "}
                    {item.checkIn}
                  </p>

                  <p>
                    Check Out:
                    {" "}
                    {item.checkOut}
                  </p>

                  <p>
                    Guests:
                    {" "}
                    {item.guests}
                  </p>

                </Card>

              </Col>

            ))

          )}

        </Row>

      </Container>

    </div>
  );
}

export default MyBookings;