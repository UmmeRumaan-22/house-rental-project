import { useEffect, useState } from "react";

import {
  Container,
  Card,
  Button,
  Row,
  Col,
} from "react-bootstrap";

function SavedProperties() {

  const [savedProperties, setSavedProperties] =
    useState([]);

  useEffect(() => {

    const saved =
      JSON.parse(
        localStorage.getItem(
          "savedProperties"
        )
      ) || [];

    setSavedProperties(saved);

  }, []);

  // REMOVE PROPERTY
  const removeProperty = (id) => {

    const updatedProperties =
      savedProperties.filter(
        (item) => item.id !== id
      );

    setSavedProperties(
      updatedProperties
    );

    localStorage.setItem(
      "savedProperties",
      JSON.stringify(
        updatedProperties
      )
    );

    alert("Property Removed");

  };

  return (

    <div className="saved-page">

      <Container className="py-5">

        <h1 className="page-title text-center mb-5">
          Saved Properties
        </h1>

        <Row>

          {savedProperties.length === 0 ? (

            <h3 className="text-white text-center">
              No Saved Properties
            </h3>

          ) : (

            savedProperties.map(
              (property) => (

                <Col
                  md={4}
                  className="mb-4"
                  key={property.id}
                >

                  <Card className="shadow-lg border-0 saved-card">

                    <Card.Img
                      variant="top"
                      src={`http://localhost:3001/uploads/${property.image}`}
                      style={{
                        height: "250px",
                        objectFit: "cover",
                      }}
                    />

                    <Card.Body>

                      <h3>
                        {
                          property.propertyType
                        }
                      </h3>

                      <p>
                        📍 {property.city}
                      </p>

                      <p>
                        ₹
                        {
                          property.rentPerNight
                        }
                      </p>

                      <Button
                        variant="danger"
                        className="w-100"
                        onClick={() =>
                          removeProperty(
                            property.id
                          )
                        }
                      >
                        Remove From Saved
                      </Button>

                    </Card.Body>

                  </Card>

                </Col>
              )
            )
          )}

        </Row>

      </Container>

    </div>
  );
}

export default SavedProperties;