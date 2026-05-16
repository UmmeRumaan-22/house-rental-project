import { useNavigate } from "react-router-dom";

import {
  Container,
  Button,
} from "react-bootstrap";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">

      <div className="overlay">

        <Container className="text-center hero-content">

          <h1 className="main-title">
            India Rental Homes
          </h1>

          <p className="hero-text">
            Find Luxury Rental Homes,
            Apartments, Villas and
            Vacation Stays Across India
          </p>

          <h4 className="login-message">
            Login or Signup to Continue
          </h4>

          <div className="mt-4 d-flex justify-content-center gap-3">

            <Button
              variant="primary"
              size="lg"
              onClick={() =>
                navigate("/login")
              }
            >
              Login
            </Button>

            <Button
              variant="success"
              size="lg"
              onClick={() =>
                navigate("/signup")
              }
            >
              Signup
            </Button>

          </div>

        </Container>

      </div>

    </div>
  );
}

export default Home;