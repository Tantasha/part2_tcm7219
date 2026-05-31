/*
Student Name: Myobin (Tasha) Kim
Student ID: 17978962

This is the main file that will connect:
- BookingStatus
- InteractiveMap
-DriverDashboard
-PaymentRequest
*/

import { useState } from 'react';
import BookingStatus from './components/BookingStatus.jsx';
import InteractiveMap from './components/InteractiveMap.jsx';
import DriverDashboard from './components/DriverDashboard.jsx';
import PaymentRequest from './components/PaymentRequest.jsx';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('map');

  return (
    <div>
      <div className="tab-menu">
        <button
          className={activeTab === 'map' ? 'tab-button active' : 'tab-button'}
          onClick={() => setActiveTab('map')}
        >
          Interactive Map
        </button>

        <button
          className={
            activeTab === 'status' ? 'tab-button active' : 'tab-button'
          }
          onClick={() => setActiveTab('status')}
        >
          Booking Status
        </button>

        <button
          className={
            activeTab === 'driver' ? 'tab-button active' : 'tab-button'
          }
          onClick={() => setActiveTab('driver')}
        >
          Driver Dashboard
        </button>

        <button
          className={
            activeTab === 'payment' ? 'tab-button active' : 'tab-button'
          }
          onClick={() => setActiveTab('payment')}
        >
          Payment Request
        </button>
      </div>

      {activeTab === 'status' && <BookingStatus />}
      {activeTab === 'map' && <InteractiveMap />}
      {activeTab === 'driver' && <DriverDashboard />}
      {activeTab === 'payment' && <PaymentRequest />}
    </div>
  );
}
