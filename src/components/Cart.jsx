import React from "react";
import "../styles/Cart.css"; // Make sure you create this CSS file
import f1 from "../assets/img/products/f1.jpg";
import n1 from "../assets/img/products/n1.jpg";
import n6 from "../assets/img/products/n6.jpg";

export default function Cart() {
    const cartItems = [
        {
            title: "T-Shirts",
            text: "Please check our new products",
            image: f1,
        },
        {
            title: "Shirts",
            text: "Please check our new products",
            image: n1,
        },
        {
            title: "Men Shorts",
            text: "Please check our new products",
            image: n6,
        },
    ];

    return (
        <section id="carts" className="py-5">
            <div className="container">
                <div className="row justify-content-center">
                    {cartItems.map((item, index) => (
                        <div
                            className="col-12 col-sm-8 col-md-4 mb-4 d-flex justify-content-center"
                            key={index}
                        >
                            <div className="card custom-card text-center">
                                <img src={item.image} className="card-img-top" alt={item.title} />
                                <div className="card-body">
                                    <h5 className="card-title">{item.title}</h5>
                                    <p className="card-text">{item.text}</p>
                                    <a href="#" className="btn btn-primary">
                                        Check More
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
