import { useState } from "react";

import axios from "axios";

import {
  Container,
  Form,
  Button,
  Row,
  Col,
  Card,
} from "react-bootstrap";

function AddProperty() {

  const [formData, setFormData] =
    useState({
      listedBy: "",
      city: "",
      state: "",
      pincode: "",
      address: "",
      propertyType: "",
      bedrooms: "",
      bathrooms: "",
      rentPerNight: "",
      description: "",
      latitude: "",
      longitude: "",
    });

  const [image, setImage] =
    useState(null);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const data =
        new FormData();

      Object.keys(formData).forEach(
        (key) => {
          data.append(
            key,
            formData[key]
          );
        }
      );

      data.append("image", image);

      await axios.post(
        "http://localhost:3001/api/property",
        data,
        {
          headers: {
            "Content-Type":
              "multipart/form-data",
          },
        }
      );

      alert(
        "Property Uploaded Successfully"
      );

    } catch (err) {

      console.log(err);

      alert("Upload Failed");
    }
  };

  return (

    <div className="upload-page">

      <Container className="py-5">

        <Card className="upload-form shadow-lg">

          <h1 className="text-center mb-4">
            Upload Property
          </h1>

          <Form onSubmit={handleSubmit}>

            <Row>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Listed By
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="listedBy"
                    onChange={
                      handleChange
                    }
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Property Type
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="propertyType"
                    onChange={
                      handleChange
                    }
                  />
                </Form.Group>
              </Col>

            </Row>

            <Row>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    City
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="city"
                    onChange={
                      handleChange
                    }
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    State
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="state"
                    onChange={
                      handleChange
                    }
                  />
                </Form.Group>
              </Col>

            </Row>

            <Row>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Bedrooms
                  </Form.Label>

                  <Form.Control
                    type="number"
                    name="bedrooms"
                    onChange={
                      handleChange
                    }
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Bathrooms
                  </Form.Label>

                  <Form.Control
                    type="number"
                    name="bathrooms"
                    onChange={
                      handleChange
                    }
                  />
                </Form.Group>
              </Col>

            </Row>

            <Form.Group className="mb-3">

              <Form.Label>
                Address
              </Form.Label>

              <Form.Control
                as="textarea"
                rows={3}
                name="address"
                onChange={
                  handleChange
                }
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>
                Description
              </Form.Label>

              <Form.Control
                as="textarea"
                rows={4}
                name="description"
                onChange={
                  handleChange
                }
              />

            </Form.Group>

            <Row>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Rent Per Night
                  </Form.Label>

                  <Form.Control
                    type="number"
                    name="rentPerNight"
                    onChange={
                      handleChange
                    }
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Pincode
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="pincode"
                    onChange={
                      handleChange
                    }
                  />
                </Form.Group>
              </Col>

            </Row>

            <Row>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Latitude
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="latitude"
                    onChange={
                      handleChange
                    }
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Longitude
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="longitude"
                    onChange={
                      handleChange
                    }
                  />
                </Form.Group>
              </Col>

            </Row>

            <Form.Group className="mb-4">

              <Form.Label>
                Upload Image
              </Form.Label>

              <Form.Control
                type="file"
                onChange={(e) =>
                  setImage(
                    e.target.files[0]
                  )
                }
              />

            </Form.Group>

            <Button
              type="submit"
              variant="primary"
              className="w-100"
            >
              Upload Property
            </Button>

          </Form>

        </Card>

      </Container>

    </div>
  );
}

export default AddProperty;