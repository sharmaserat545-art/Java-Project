import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const TourList = () => {
  const [tours, setTours] = useState([]);

  useEffect(() => {
    const fetchTours = async () => {
      try {
        const response = await axios.get("http://localhost:8080/tours");
        setTours(response.data);
      } catch (error) {
        console.error("Error fetching tours:", error);
      }
    };

    fetchTours();
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Tour List</h2>

      <div className="row">
        {tours.map((tour) => (
          <div className="col-md-4" key={tour.id}>
            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title">{tour.tourName}</h5>
                <p className="card-text">{tour.description}</p>
                <p className="card-text"><strong>Location:</strong> {tour.location}</p>
                <p className="card-text"><strong>Price:</strong> ₹{tour.price}</p>
                {/* Update the Link to navigate to the correct booking page */}
                <Link to={`/tours/${tour.id}/book`} className="btn btn-primary">Book Now</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TourList;
