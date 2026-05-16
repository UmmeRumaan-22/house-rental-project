import {
  Container,
  Row,
  Col,
  Card,
} from "react-bootstrap";

import { useEffect, useState } from "react";

import axios from "axios";

function Reviews() {

  const [reviews, setReviews] =
    useState([]);

  useEffect(() => {

    fetchReviews();

  }, []);

  const fetchReviews = async () => {

    try {

      const res = await axios.get(
        "http://localhost:3001/api/review/all"
      );

      setReviews(res.data);

    } catch (err) {

      console.log(err);
    }
  };

  return (

    <div className="reviews-dashboard">

      <Container className="py-5">

        <h1 className="text-center text-white mb-5">
          Guest Reviews
        </h1>

        <Row>

          {reviews.map((item) => (

            <Col
              md={4}
              key={item.id}
              className="mb-4"
            >

              <Card className="shadow-lg border-0 p-4 review-card">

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

            </Col>
          ))}

        </Row>

      </Container>

    </div>
  );
}

export default Reviews;