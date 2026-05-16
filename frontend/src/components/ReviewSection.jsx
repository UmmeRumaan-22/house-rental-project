import { useEffect, useState } from "react";

import axios from "axios";

import {
  Container,
  Card,
  Button,
  Form,
} from "react-bootstrap";

function ReviewSection() {

  const [reviews, setReviews] =
    useState([]);

  const [rating, setRating] =
    useState("");

  const [review, setReview] =
    useState("");

  useEffect(() => {
    fetchReviews();
  }, []);

  // FETCH REVIEWS
  const fetchReviews = async () => {

    try {

      const res = await axios.get(
        "http://localhost:3001/api/review"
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

      await axios.post(
        "http://localhost:3001/api/review",
        {
          propertyId: 1,
          userId: user.id,
          rating,
          review,
        }
      );

      alert("Review Added");

      setRating("");
      setReview("");

      fetchReviews();

    } catch (err) {

      console.log(err);

      alert("Review Failed");
    }
  };

  return (

    <div className="review-page">

      <Container className="py-5">

        <h1 className="text-center text-white mb-5">
          Guest Reviews
        </h1>

        <Card className="p-4 shadow-lg mb-5">

          <h3 className="mb-4">
            Add Your Review
          </h3>

          <Form.Group className="mb-3">

            <Form.Label>
              Rating
            </Form.Label>

            <Form.Control
              type="number"
              min="1"
              max="5"
              value={rating}
              onChange={(e) =>
                setRating(
                  e.target.value
                )
              }
            />

          </Form.Group>

          <Form.Group className="mb-3">

            <Form.Label>
              Review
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
            />

          </Form.Group>

          <Button
            variant="primary"
            onClick={submitReview}
          >
            Submit Review
          </Button>

        </Card>

        {/* REVIEWS */}

        {reviews.map((item) => (

          <Card
            key={item.id}
            className="p-4 mb-4 shadow"
          >

            <h4>
              {item.username}
            </h4>

            <p>
              ⭐ {item.rating}/5
            </p>

            <p>
              {item.review}
            </p>

          </Card>

        ))}

      </Container>

    </div>
  );
}

export default ReviewSection;