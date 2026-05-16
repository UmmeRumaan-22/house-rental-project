import { useState } from "react";

import axios from "axios";

import {
  Card,
  Form,
  Button,
} from "react-bootstrap";

function TourScheduler({ propertyId }) {

  const [visitDate,
    setVisitDate] =
    useState("");

  const [visitTime,
    setVisitTime] =
    useState("");

  const scheduleTour = async () => {

    try {

      await axios.post(
        "http://localhost:3001/api/tour/add",
        {
          propertyId,
          userId: 1,
          visitDate,
          visitTime,
        }
      );

      alert(
        "Tour Scheduled"
      );

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Card className="p-4 mt-4">

      <h3>
        Schedule Property Tour
      </h3>

      <Form.Control
        type="date"
        className="mb-3"
        onChange={(e) =>
          setVisitDate(
            e.target.value
          )
        }
      />

      <Form.Control
        type="time"
        className="mb-3"
        onChange={(e) =>
          setVisitTime(
            e.target.value
          )
        }
      />

      <Button
        onClick={scheduleTour}
      >
        Schedule Tour
      </Button>

    </Card>
  );
}

export default TourScheduler;