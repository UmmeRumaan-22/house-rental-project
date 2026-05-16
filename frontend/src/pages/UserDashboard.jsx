import { useEffect, useState } from "react";
import axios from "axios";

import {
  FaHome,
  FaBookmark,
  FaUpload,
  FaStar,
  FaSignOutAlt,
  FaMapMarkerAlt,
  FaBed,
  FaBath,
  FaMoneyBill,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();

  const [properties, setProperties] =
    useState([]);

  const [search, setSearch] =
    useState("");

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3001/api/property"
      );

      setProperties(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // SAVE PROPERTY
  const saveProperty = (property) => {
    const existing =
      JSON.parse(
        localStorage.getItem(
          "savedProperties"
        )
      ) || [];

    existing.push(property);

    localStorage.setItem(
      "savedProperties",
      JSON.stringify(existing)
    );

    alert("Property Saved");
  };

  // BOOK PROPERTY
  const bookProperty = (property) => {
    const existing =
      JSON.parse(
        localStorage.getItem(
          "myBookings"
        )
      ) || [];

    existing.push(property);

    localStorage.setItem(
      "myBookings",
      JSON.stringify(existing)
    );

    alert("Booking Successful");
  };

  const filteredProperties =
    properties.filter((property) =>
      property.city
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <div className="sidebar">

        <h2 className="logo">
          India Rental Homes
        </h2>

        <ul>

          <li>
            <FaHome />
            Dashboard
          </li>

          <li
            onClick={() =>
              navigate("/my-bookings")
            }
          >
            <FaBookmark />
            My Bookings
          </li>

          <li
            onClick={() =>
              navigate(
                "/saved-properties"
              )
            }
          >
            <FaBookmark />
            Saved Properties
          </li>

          <li
            onClick={() =>
              navigate("/add-property")
            }
          >
            <FaUpload />
            Upload Property
          </li>

          {/* <li
  onClick={() =>
    navigate("/reviews")
  }
>
  <FaStar />
  Guest Reviews
</li> */}

        </ul>

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.clear();
            navigate("/");
          }}
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>

      {/* MAIN */}
      <div className="main-content">

        {/* TOP */}
        <div className="top-section">

          <div>
            <h1>
              Welcome 👋
            </h1>

            <p>
              Find Your Dream Rental
              Property
            </p>
          </div>

          {/* SEARCH */}
          <div className="search-box">

            <input
              type="text"
              placeholder="Search by location..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <button>
              Search
            </button>

          </div>
        </div>

        {/* PROPERTY LIST */}
        <h2 className="property-title">
          Available Properties
        </h2>

        <div className="property-grid">

          {filteredProperties.map(
            (property) => (

              <div
                className="property-card"
                key={property.id}
              >

                <img
                  src={`http://localhost:3001/uploads/${property.image}`}
                  alt=""
                />

                <div className="property-body">

                  <h3>
                    {
                      property.propertyType
                    }
                  </h3>

                  <p>
                    <FaMapMarkerAlt />
                    {" "}
                    {property.city},
                    {" "}
                    {property.state}
                  </p>

                  <p>
                    <FaBed />
                    {" "}
                    Bedrooms:
                    {" "}
                    {
                      property.bedrooms
                    }
                  </p>

                  <p>
                    <FaBath />
                    {" "}
                    Bathrooms:
                    {" "}
                    {
                      property.bathrooms
                    }
                  </p>

                  <p>
                    <FaMoneyBill />
                    {" "}
                    ₹
                    {
                      property.rentPerNight
                    }
                  </p>

                  <p>
                    {property.description}
                  </p>

                  <div className="btn-group">

  <button
    className="details-btn"
    onClick={() =>
      navigate(
        `/property/${property.id}`
      )
    }
  >
    Details
  </button>

  <button
    className="book-btn"
    onClick={() =>
      navigate(
        `/booking/${property.id}`
      )
    }
  >
    Book Now
  </button>



                    <button
                      className="save-btn"
                      onClick={() =>
                        saveProperty(
                          property
                        )
                      }
                    >
                      Save
                    </button>

                  </div>

                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;