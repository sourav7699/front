import React from "react";
import { FaFacebook, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Company Info */}
                <div className="footer-section">
                    <h2 className="footer-title">Fasshion</h2>
                    <p className="footer-description">
                        Premium quality products delivered to your door. Shop with ease, anytime, anywhere.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-section">
                    <h3 className="footer-heading">Quick Links</h3>
                    <ul className="footer-links">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Shop</a></li>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>

                {/* Customer Service */}
                <div className="footer-section">
                    <h3 className="footer-heading">Customer Service</h3>
                    <ul className="footer-links">
                        <li><a href="#">FAQ</a></li>
                        <li><a href="#">Shipping & Returns</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms & Conditions</a></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div className="footer-section">
                    <h3 className="footer-heading">Join Our Newsletter</h3>
                    <p className="footer-description">Get updates on new products and upcoming sales.</p>
                    <form className="footer-form">
                        <input type="email" placeholder="Your email" className="footer-input" />
                        <button className="footer-button">Subscribe</button>
                    </form>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; 2025 ShopVerse. All rights reserved.</p>
                <div className="footer-icons">
                    <a href="#"><FaFacebook /></a>
                    <a href="#"><FaInstagram /></a>
                    <a href="#"><FaTwitter /></a>
                    <a href="#"><FaYoutube /></a>
                </div>
                <div>
                    <h1>this template made by ashiv</h1>
                </div>
            </div>
        </footer>
    );
};

export default Footer;


