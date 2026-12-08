import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {

    return (

        <div className="home">


            {/* Hero Section */}

            <section className="hero">

                <div className="hero-content">

                    <h1>
                        Save Food.
                        <br />
                        Help People.
                        <br />
                        Reduce Waste.
                    </h1>


                    <p>
                        Foodcare connects food donors with NGOs
                        to ensure surplus food reaches people
                        who need it.
                    </p>


                    <div className="hero-buttons">

                        <Link
                            to="/donor-register"
                            className="primary-btn"
                        >
                            Donate Food
                        </Link>


                        <Link
                            to="/ngo-register"
                            className="secondary-btn"
                        >
                            Join as NGO
                        </Link>

                    </div>

                </div>

            </section>



            {/* Features Section */}

            <section className="features">

                <h2>
                    What We Do
                </h2>


                <div className="feature-container">


                    <div className="feature-card">

                        <h3>
                            🍱 Donate Food
                        </h3>

                        <p>
                            Restaurants and individuals can
                            donate surplus food easily.
                        </p>

                    </div>



                    <div className="feature-card">

                        <h3>
                            🤝 Connect NGOs
                        </h3>

                        <p>
                            NGOs can find and collect available
                            food donations.
                        </p>

                    </div>



                    <div className="feature-card">

                        <h3>
                            🌱 Reduce Waste
                        </h3>

                        <p>
                            Together we can reduce food waste
                            and help communities.
                        </p>

                    </div>


                </div>

            </section>



            {/* Statistics */}

            <section className="stats">


                <div className="stat-box">

                    <h2>
                        500+
                    </h2>

                    <p>
                        Meals Saved
                    </p>

                </div>



                <div className="stat-box">

                    <h2>
                        100+
                    </h2>

                    <p>
                        Donors
                    </p>

                </div>



                <div className="stat-box">

                    <h2>
                        50+
                    </h2>

                    <p>
                        NGOs Connected
                    </p>

                </div>


            </section>


        </div>

    );

}

export default Home;