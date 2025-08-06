import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

const OrderConfirmation = () => {
  return (
    <div className="container my-5 d-flex justify-content-center">
      <div className="border p-5 shadow-lg rounded text-center" style={{ maxWidth: "600px" }}>
        <div className="mb-4">
          <div className="display-1 text-success">✅</div>
          <h2 className="mt-3 text-primary">Order Placed Successfully!</h2>
          <p className="text-muted">Thank you for your purchase. Your order has been confirmed.</p>
        </div>

        {/* Order Details */}
        <div className="mb-4 text-start">
          <h5 className="border-bottom pb-2 mb-3">📦 Order Details</h5>
          <p><strong>Order ID:</strong> #ORD123456</p>
          <p><strong>Estimated Delivery:</strong> July 15 - July 18, 2025</p>
          <p><strong>Shipping To:</strong> Rahul Sharma, Bengaluru, India</p>
        </div>

        {/* Buttons */}
        <div className="d-grid gap-3 mt-4">
           <Link to="/" className="btn btn-primary mx-2">
        🏠 Go to Home
      </Link>
          <Link to="/viewOrder" className="btn btn-outline-secondary">
            📋 View My Orders
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
