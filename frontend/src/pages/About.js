import React from "react";
import "./About.css";

function About() {

    return (

        <div className="about-page">

            {/* HERO */}

            <section className="about-hero">

                <div className="hero-icon">
                    🍃
                </div>

                <h1>
                    About Foodcare
                </h1>

                <p>
                    Turning surplus food into meaningful support
                    for people in need.
                </p>

            </section>


            {/* ABOUT */}

            <section className="about-content">

                <div className="about-text">

                    <h2>
                        What is Foodcare?
                    </h2>

                    <p>
                        Foodcare is a food waste management and donation
                        tracking platform designed to connect food donors
                        with NGOs.
                    </p>

                    <p>
                        Many restaurants, organizations, events and
                        individuals have surplus food that could still
                        be useful. Foodcare provides a platform where
                        donors can share available food and NGOs can
                        request donations according to their needs.
                    </p>

                    <p>
                        Our goal is to reduce food wastage while helping
                        organizations distribute food to people who need
                        it.
                    </p>

                </div>


                <div className="about-card">

                    <div className="about-icon">
                        🍃
                    </div>

                    <h3>
                        Our Mission
                    </h3>

                    <p>
                        Reduce food waste and create a simple connection
                        between food donors and NGOs.
                    </p>

                </div>

            </section>


            {/* HOW IT WORKS */}

            <section className="how-section">


                <h2>
                    How Foodcare Works
                </h2>

                <p className="section-description">
                    A simple process to make food donation easier.
                </p>


                <div className="steps">

                    <div className="step">

                        <div className="step-number">
                            1
                        </div>

                        <h3>
                            Donate Food
                        </h3>

                        <p>
                            Donors add information about their available
                            food, quantity, expiry time and pickup address.
                        </p>

                    </div>


                    <div className="step">

                        <div className="step-number">
                            2
                        </div>

                        <h3>
                            NGO Requests
                        </h3>

                        <p>
                            NGOs can view available donations and request
                            the quantity they need.
                        </p>

                    </div>


                    <div className="step">

                        <div className="step-number">
                            3
                        </div>

                        <h3>
                            Food Distribution
                        </h3>

                        <p>
                            Donors and NGOs coordinate the pickup so that
                            surplus food can reach people in need.
                        </p>

                    </div>

                </div>

            </section>


            {/* FEATURES */}

            <section className="features-section">

                <h2>
                    Why Foodcare?
                </h2>


                <div className="features">

                    <div className="feature">

                        <span>
                            🍱
                        </span>

                        <h3>
                            Reduce Food Waste
                        </h3>

                        <p>
                            Give surplus food a second purpose instead
                            of letting it go to waste.
                        </p>

                    </div>


                    <div className="feature">

                        <span>
                            🤝
                        </span>

                        <h3>
                            Connect Donors & NGOs
                        </h3>

                        <p>
                            Create a direct connection between food
                            donors and organizations.
                        </p>

                    </div>


                    <div className="feature">

                        <span>
                            📊
                        </span>

                        <h3>
                            Track Donations
                        </h3>

                        <p>
                            Manage donations and requests through an
                            organized digital platform.
                        </p>

                    </div>

                </div>

            </section>

        </div>
    );
}

export default About;