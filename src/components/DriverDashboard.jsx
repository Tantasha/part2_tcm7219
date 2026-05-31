/*
  Student Name: Myobin (Tasha) Kim
  Student ID: 17978962

  Simple driver dashboard for CabsOnline.
*/

import { useState } from "react";
import "./DriverDashboard.css";

export default function DriverDashboard() {
  const [bookings, setBookings] = useState([
    {
      id: "BRN0001",
      customer: "Sarah Lee",
      pickup: "Auckland CBD",
      destination: "Britomart",
      time: "10:30 AM",
      status: "Waiting",
    },
    {
      id: "BRN0002",
      customer: "James Smith",
      pickup: "Queen Street",
      destination: "Sky Tower",
      time: "11:15 AM",
      status: "Waiting",
    },
  ]);

  function acceptBooking(id) {
    setBookings(
      bookings.map((booking) =>
        booking.id === id
          ? { ...booking, status: "Accepted" }
          : booking
      )
    );
  }

  function completeBooking(id) {
    setBookings(
      bookings.map((booking) =>
        booking.id === id
          ? { ...booking, status: "Completed" }
          : booking
      )
    );
  }

  return (
    <section className="driver-dashboard">
      <div className="dashboard-header">
        <h2>Driver Dashboard</h2>
        <p>View and manage assigned customer bookings</p>
      </div>

      <div className="booking-list">
        {bookings.map((booking) => (
          <div className="booking-card" key={booking.id}>
            <h3>{booking.id}</h3>

            <p><strong>Customer:</strong> {booking.customer}</p>
            <p><strong>Pickup:</strong> {booking.pickup}</p>
            <p><strong>Destination:</strong> {booking.destination}</p>
            <p><strong>Pickup Time:</strong> {booking.time}</p>
            <p><strong>Status:</strong> {booking.status}</p>

            <div className="button-group">
              <button
                className="primary-button"
                onClick={() => acceptBooking(booking.id)}
              >
                Accept Booking
              </button>

              <button
                className="secondary-button"
                onClick={() => completeBooking(booking.id)}
              >
                Complete Booking
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}