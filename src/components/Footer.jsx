// component/Footer.jsx
import React from "react";
import "../styles/Footer.css";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container py-5">
                <div className="row text-white">
                    {/* Logo & Description */}
                    <div className="col-md-3 col-sm-6 mb-4">
                        <h4 className="logo-text">CaraShop</h4>
                        <p>Your trusted online store for top-quality products and fashion trends.</p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-3 col-sm-6 mb-4">
                        <h5>Quick Links</h5>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/shop">Shop</Link></li>
                            <li><Link to="/blog">Blog</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div className="col-md-3 col-sm-6 mb-4">
                        <h5>Support</h5>
                        <ul className="footer-links">
                            <li><a href="#">FAQs</a></li>
                            <li><a href="#">Shipping</a></li>
                            <li><a href="#">Returns</a></li>
                            <li><a href="#">Order Tracking</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-md-3 col-sm-6 mb-4">
                        <h5>Contact</h5>
                        <p>Email: support@carashop.com</p>
                        <p>Phone: +91 9876543210</p>
                        <div className="social-icons mt-3">
                            <a href="#"><i className="bi bi-facebook"></i></a>
                            <a href="#"><i className="bi bi-instagram"></i></a>
                            <a href="#"><i className="bi bi-twitter-x"></i></a>
                            <a href="#"><i className="bi bi-youtube"></i></a>
                        </div>
                    </div>
                </div>
                <hr className="border-light" />
                <p className="text-center text-light small mb-0">© 2025 CaraShop. All rights reserved.</p>
            </div>
        </footer>
    );
}
