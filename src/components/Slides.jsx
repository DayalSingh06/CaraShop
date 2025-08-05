// components/Slides.jsx
import React from 'react';
import '../styles/Slides.css';

// Images
import slide1 from '../assets/img/slid 1.png';
import slide2 from '../assets/img/slids/1.jpg';
import slide3 from '../assets/img/slids/2.jpg';
import slide4 from '../assets/img/slids/4.jpg';
import buttonImage from '../assets/img/button.png';

export default function Slides() {
    return (
        <section id="slids">
            <div
                id="carouselExampleSlidesOnly"
                className="carousel slide"
                data-bs-ride="carousel"
                data-bs-interval="2000"
            >
                <div className="carousel-inner">
                    <div className="carousel-item active position-relative">
                        <img src={slide1} className="d-block w-100" alt="Slide 1" />
                        <section id="slid_1">
                            <h4>Trade-in-offer</h4>
                            <h2>Super value deals</h2>
                            <h1>On all products</h1>
                            <p>Save more with coupons & up to 70% off!</p>
                            <button
                                style={{
                                    backgroundImage: `url(${buttonImage})`,
                                }}
                            >
                                Shop Now
                            </button>
                        </section>
                    </div>
                    <div className="carousel-item">
                        <img src={slide2} className="d-block w-100" alt="Slide 2" />
                    </div>
                    <div className="carousel-item">
                        <img src={slide3} className="d-block w-100" alt="Slide 3" />
                    </div>
                    <div className="carousel-item">
                        <img src={slide4} className="d-block w-100" alt="Slide 4" />
                    </div>
                </div>
            </div>
        </section>
    );
}
