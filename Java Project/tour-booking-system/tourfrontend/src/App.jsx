import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import TourList from "./components/TourList";
import CreateTour from "./components/CreateTour";
import UserForm from "./components/UserForm"; // ✅ Add this import
import "./App.css"; // Custom styles for the homepage

const App = () => {
  return (
    <Router>
      <div>
        {/* Main Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tours" element={<TourList />} />
          <Route path="/create" element={<CreateTour />} />
          <Route path="/tours/:tourId/book" element={<UserForm />} /> {/* ✅ New Route */}
        </Routes>
      </div>
    </Router>
  );
};

// Home component with the hero section
const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section text-white">
        <div className="hero-content">
          <h1>Welcome to Your Travel Booking Hub</h1>
          <p>Your dream vacation is just a click away. Discover exciting tours and book your adventure now!</p>
          <Link to="/tours" className="btn btn-primary btn-lg">
            Explore Tours
          </Link>
        </div>
      </section>
    </div>
  );
};

export default App;
