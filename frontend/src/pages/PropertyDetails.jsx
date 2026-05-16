import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import axios from "axios";

import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
} from "react-bootstrap";

function PropertyDetails() {

  const { id } = useParams();

  const [property, setProperty] =
    useState(null);

  const [reviews, setReviews] =
    useState([]);

  const [rating, setRating] =
    useState("");

  const [review, setReview] =
    useState("");

  useEffect(() => {

    fetchProperty();

    fetchReviews();

  }, []);

  // FETCH PROPERTY

  const fetchProperty = async () => {

    try {

      const res = await axios.get(
        `http://localhost:3001/api/property/${id}`
      );

      setProperty(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  // FETCH REVIEWS

  const fetchReviews = async () => {

    try {

      const res = await axios.get(
        `http://localhost:3001/api/review/${id}`
      );

      setReviews(res.data);

    } catch (err) {

      console.log(err);

    }
  };

  // ADD REVIEW

  const submitReview = async () => {

    try {

      const user =
        JSON.parse(
          localStorage.getItem("user")
        );

      if (!user) {

        alert("Please Login First");

        return;
      }

      if (!rating || !review) {

        alert(
          "Please enter rating and review"
        );

        return;
      }

      await axios.post(
        "http://localhost:3001/api/review",
        {
          propertyId: Number(id),
          userId: user.id,
          rating,
          review,
        }
      );

      alert("Review Added Successfully");

      setRating("");
      setReview("");

      fetchReviews();

    } catch (err) {

      console.log(err);

      alert("Review Failed");
    }
  };

  if (!property) {

    return <h2>Loading...</h2>;
  }

  return (

    <div className="details-page">

      <Container className="py-5">

        {/* PROPERTY DETAILS */}

        <Row className="mb-5">

          <Col md={6}>

            <img
              src={`http://localhost:3001/uploads/${property.image}`}
              alt=""
              className="img-fluid rounded shadow"
              style={{
                height: "500px",
                width: "100%",
                objectFit: "cover",
              }}
            />

          </Col>

          <Col md={6}>

            <Card className="shadow-lg border-0 p-4">

              <h2 className="text-primary">
                {property.propertyType}
              </h2>

              <p>
                📍 {property.address}
              </p>

              <p>
                <b>City:</b>{" "}
                {property.city}
              </p>

              <p>
                <b>State:</b>{" "}
                {property.state}
              </p>

              <p>
                <b>Bedrooms:</b>{" "}
                {property.bedrooms}
              </p>

              <p>
                <b>Bathrooms:</b>{" "}
                {property.bathrooms}
              </p>

              <p>
                <b>Rent:</b> ₹
                {property.rentPerNight}
              </p>

              <p>
                {property.description}
              </p>

            </Card>

          </Col>

        </Row>

        {/* REVIEW SECTION */}

        <Row>

          <Col md={12}>

            <Card className="p-4 shadow-lg border-0">

              <h2 className="mb-4">
                Guest Reviews
              </h2>

              {/* ADD REVIEW */}

              <Form>

                {/* RATING */}

                <Form.Group className="mb-3">

                  <Form.Label className="fw-bold">
                    Give Rating
                  </Form.Label>

                  <Form.Select
                    value={rating}
                    onChange={(e) =>
                      setRating(
                        e.target.value
                      )
                    }
                  >

                    <option value="">
                      Select Rating
                    </option>

                    <option value="1">
                      ⭐☆☆☆☆ (1 Star)
                    </option>

                    <option value="2">
                      ⭐⭐☆☆☆ (2 Stars)
                    </option>

                    <option value="3">
                      ⭐⭐⭐☆☆ (3 Stars)
                    </option>

                    <option value="4">
                      ⭐⭐⭐⭐☆ (4 Stars)
                    </option>

                    <option value="5">
                      ⭐⭐⭐⭐⭐ (5 Stars)
                    </option>

                  </Form.Select>

                </Form.Group>

                {/* REVIEW */}

                <Form.Group className="mb-3">

                  <Form.Label>
                    Write Review
                  </Form.Label>

                  <Form.Control
                    as="textarea"
                    rows={4}
                    value={review}
                    onChange={(e) =>
                      setReview(
                        e.target.value
                      )
                    }
                    placeholder="Write your review..."
                  />

                </Form.Group>

                <Button
                  variant="primary"
                  onClick={submitReview}
                >
                  Submit Review
                </Button>

              </Form>

              <hr />

              {/* SHOW REVIEWS */}

              {reviews.length === 0 ? (

                <p>
                  Be the first guest to review this property ⭐
                </p>

              ) : (

                reviews.map((item) => (

                  <Card key={item.id} className="p-3 mb-3 review-card">

  <div className="d-flex justify-content-between align-items-center">

    <h5 className="fw-bold text-primary mb-0">
      {item.username}
    </h5>

    <h5 className="text-warning mb-0">
      {"⭐".repeat(Number(item.rating))}
      {"☆".repeat(5 - Number(item.rating))}
    </h5>

  </div>

  <p className="mt-2 mb-0">
    {item.review}
  </p>

</Card>

                ))

              )}

            </Card>

          </Col>

        </Row>

      </Container>

    </div>
  );
}

export default PropertyDetails;