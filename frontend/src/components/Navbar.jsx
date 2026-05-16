import {
  Navbar,
  Container,
  Button,
} from "react-bootstrap";

function CustomNavbar({
  openLogin,
  openSignup,
}) {
  return (
    <Navbar
      bg="dark"
      variant="dark"
      expand="lg"
      className="px-4"
    >
      <Container fluid>
        <Navbar.Brand
          style={{
            fontSize: "32px",
            fontWeight: "bold",
          }}
        >
          India Rental Homes
        </Navbar.Brand>

        <div>
          <Button
            variant="primary"
            className="me-3"
            onClick={openLogin}
          >
            Login
          </Button>

          <Button
            variant="success"
            onClick={openSignup}
          >
            Signup
          </Button>
        </div>
      </Container>
    </Navbar>
  );
}

export default CustomNavbar;