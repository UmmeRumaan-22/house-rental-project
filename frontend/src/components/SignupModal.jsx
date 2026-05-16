import { useState } from "react";

import axios from "axios";

import {
  Container,
  Form,
  Button,
  Card,
} from "react-bootstrap";

import { useNavigate } from "react-router-dom";

function SignupPage() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      username: "",
      phone: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "customer",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      return alert(
        "Passwords do not match"
      );
    }

    try {
      await axios.post(
        "http://localhost:3001/api/auth/signup",
        formData
      );

      alert("Signup Successful");

      navigate("/login");

    } catch (err) {
      alert("Signup Failed");
    }
  };

  return (
    <div className="auth-bg">

      <Container className="d-flex justify-content-center align-items-center vh-100">

        <Card className="auth-card p-4">

          <h2 className="text-center mb-4">
            Create Account
          </h2>

          <Form onSubmit={handleSignup}>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Username"
                name="username"
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Phone"
                name="phone"
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="email"
                placeholder="Email"
                name="email"
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="password"
                placeholder="Create Password"
                name="password"
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="password"
                placeholder="Confirm Password"
                name="confirmPassword"
                onChange={handleChange}
              />
            </Form.Group>

            <Button
              type="submit"
              variant="success"
              className="w-100"
            >
              Signup
            </Button>

          </Form>

        </Card>

      </Container>

    </div>
  );
}

export default SignupPage;