import { useNavigate } from "react-router-dom";

function PropertyCard({ property }) {
  const navigate = useNavigate();

  return (
    <div className="col-md-4 mb-4">
      <div className="card shadow-lg border-0 h-100">

        <img
          src={property.image}
          className="card-img-top"
          alt="property"
          style={{
            height: "250px",
            objectFit: "cover",
          }}
        />

        <div className="card-body">
          <h3>{property.propertyType}</h3>

          <p>
            <b>City:</b> {property.city}
          </p>

          <p>
            <b>State:</b> {property.state}
          </p>

          <p>
            <b>Bedrooms:</b> {property.bedrooms}
          </p>

          <p>
            <b>Bathrooms:</b> {property.bathrooms}
          </p>

          <h4 className="text-success">
            ₹{property.rentPerNight}
          </h4>

          <button
            className="btn btn-primary w-100 mt-3"
            onClick={() =>
              navigate(`/property/${property.id}`)
            }
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;