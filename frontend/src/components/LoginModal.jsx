import { useState } from "react";

import axios from "axios";

import {
  Container,
  Form,
  Button,
  Card,
} from "react-bootstrap";

import { useNavigate } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      emailOrPhone: "",
      password: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3001/api/auth/login",
        formData
      );

      

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      alert("Login Successful");

      navigate("/dashboard");

    } catch (err) {
      alert(
        err.response?.data?.message
      );
    }
  };

  return (
    <div className="auth-bg">

      <Container className="d-flex justify-content-center align-items-center vh-100">

        <Card className="auth-card p-4">

          <h2 className="text-center mb-4">
            User Login
          </h2>

          <Form onSubmit={handleLogin}>

            <Form.Group className="mb-3">
              <Form.Control
                type="text"
                placeholder="Email or Phone"
                name="emailOrPhone"
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Control
                type="password"
                placeholder="Password"
                name="password"
                onChange={handleChange}
              />
            </Form.Group>

            <Button
              type="submit"
              variant="primary"
              className="w-100"
            >
              Login
            </Button>

          </Form>

        </Card>

      </Container>

    </div>
  );
}

export default LoginPage;