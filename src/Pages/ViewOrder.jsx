import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

const MyOrders = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">📋 My Orders</h2>

      {/* Example Order Card */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 className="card-title mb-0">Order #ORD123456</h5>
            <span className="badge bg-success">Delivered</span>
          </div>
          <p className="mb-1"><strong>Date:</strong> July 1, 2025</p>
          <p className="mb-1"><strong>Total:</strong> $129.97</p>
          <p className="mb-3"><strong>Items:</strong> Wireless Mouse, Bluetooth Headphones</p>
          <button className="btn btn-outline-primary btn-sm">View Details</button>
        </div>
      </div>

      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 className="card-title mb-0">Order #ORD123457</h5>
            <span className="badge bg-warning text-dark">Shipped</span>
          </div>
          <p className="mb-1"><strong>Date:</strong> July 5, 2025</p>
          <p className="mb-1"><strong>Total:</strong> $89.99</p>
          <p className="mb-3"><strong>Items:</strong> Smartwatch</p>
          <button className="btn btn-outline-primary btn-sm">View Details</button>
        </div>
      </div>

      {/* Add more order cards as needed */}
    </div>
  );
};

export default MyOrders;
