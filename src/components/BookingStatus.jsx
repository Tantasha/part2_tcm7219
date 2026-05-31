/*
  Student Name: Myobin (Tasha) Kim
  Student ID: 17978962

  Simple booking status tracker for CabsOnline.
*/

import { useState } from "react";
import "./BookingStatus.css";

export default function BookingStatus() {

  // Sample booking information
  const [bookings] = useState([
    {
      id: "BRN0001",
      customer: "Sarah Lee",
      driver: "Driver 1",
      pickup: "Auckland CBD",
      destination: "Britomart",
      status: "Driver Assigned",
    },

    {
      id: "BRN0002",
      customer: "James Smith",
      driver: "Driver 2",
      pickup: "Queen Street",
      destination: "Sky Tower",
      status: "On The Way",
    },

    {
      id: "BRN0003",
      customer: "Emily Chen",
      driver: "Driver 3",
      pickup: "AUT City Campus",
      destination: "Newmarket",
      status: "Completed",
    },
  ]);

  return (
    <section className="booking-status">

      {/* Header */}
      <div className="status-header">
        <h2>Booking Status Tracker</h2>
        <p>Track current customer bookings</p>
      </div>

      {/* Booking cards */}
      <div className="status-list">

        {bookings.map((booking) => (

          <div className="status-card" key={booking.id}>

            {/* Booking number */}
            <h3>{booking.id}</h3>

            {/* Customer details */}
            <p>
              <strong>Customer:</strong> {booking.customer}
            </p>

            <p>
              <strong>Driver:</strong> {booking.driver}
            </p>

            <p>
              <strong>Pickup:</strong> {booking.pickup}
            </p>

            <p>
              <strong>Destination:</strong> {booking.destination}
            </p>

            {/* Booking status */}
            <div
              className={
                booking.status === "Completed"
                  ? "completed"
                  : booking.status === "On The Way"
                  ? "ontheway"
                  : "assigned"
              }
            >
              {booking.status}
            </div>

          </div>

        ))}

      </div>
    </section>
  );
}