/*
  Student Name: Myobin (Tasha) Kim
  Student ID: 17978962

  Simple payment request feature for customers.
*/

import { useState } from "react";
import "./PaymentRequest.css";

export default function PaymentRequest() {

  // Stores customer payment details
  const [payment, setPayment] = useState({
    customer: "",
    amount: "",
    method: "Card",
  });

  // Stores confirmation message
  const [message, setMessage] = useState("");

  // Updates form values when user types
  function handleChange(event) {
    const { name, value } = event.target;

    setPayment({
      ...payment,
      [name]: value,
    });
  }

  // Handles payment submission
  function handleSubmit(event) {
    event.preventDefault();

    // Simple validation
    if (!payment.customer || !payment.amount) {
      setMessage("Please complete all payment fields.");
      return;
    }

    // Success message
    setMessage(
      `Payment request of NZ$${payment.amount} sent successfully to ${payment.customer}.`
    );

    // Clears form after submission
    setPayment({
      customer: "",
      amount: "",
      method: "Card",
    });
  }

  return (
    <section className="payment-request">

      {/* Header */}
      <div className="payment-header">
        <h2>Payment Request</h2>
        <p>Send a simple payment request to customers</p>
      </div>

      {/* Success or error message */}
      {message && <div className="message-box">{message}</div>}

      {/* Payment form */}
      <form className="payment-form" onSubmit={handleSubmit}>

        {/* Customer name */}
        <label>Customer Name</label>
        <input
          type="text"
          name="customer"
          value={payment.customer}
          onChange={handleChange}
          placeholder="Enter customer name"
        />

        {/* Payment amount */}
        <label>Amount</label>
        <input
          type="number"
          name="amount"
          value={payment.amount}
          onChange={handleChange}
          placeholder="Enter payment amount"
        />

        {/* Payment method */}
        <label>Payment Method</label>
        <select
          name="method"
          value={payment.method}
          onChange={handleChange}
        >
          <option>Card</option>
          <option>Cash</option>
          <option>Online Banking</option>
        </select>

        {/* Submit button */}
        <button type="submit" className="primary-button">
          Send Payment Request
        </button>

      </form>
    </section>
  );
}