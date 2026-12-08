import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./Donations.css";

function Donations() {

    const [donations, setDonations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDonations();
    }, []);

    const loadDonations = () => {

        API.get("/donations/available")
            .then((res) => {
                setDonations(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error loading donations:", err);
                setLoading(false);
            });
    };


    return (

        <div className="donations-page">

            {/* ==============================
                HERO SECTION
            ============================== */}

            <section className="donations-hero">

                <h1>
                    Available Food Donations
                </h1>

                <p>
                    Help reduce food waste by connecting available
                    food with people and organizations in need.
                </p>

            </section>


            {/* ==============================
                DONATIONS SECTION
            ============================== */}

            <section className="donations-container">

                {loading ? (

                    <div className="loading">
                        Loading donations...
                    </div>

                ) : donations.length === 0 ? (

                    <div className="no-donations">

                        <div className="empty-icon">
                            🍱
                        </div>

                        <h2>
                            No Donations Available
                        </h2>

                        <p>
                            There are currently no available food
                            donations.
                        </p>

                    </div>

                ) : (

                    <div className="donations-grid">

                        {donations.map((donation) => (

                            <div
                                className="donation-card"
                                key={donation.id}
                            >

                                {/* FOOD ICON */}

                                <div className="food-icon">
                                    🍱
                                </div>


                                <div className="donation-content">

                                    {/* FOOD NAME */}

                                    <h3>
                                        {donation.foodName}
                                    </h3>


                                    {/* DONOR NAME */}

                                    <div className="donor-name">

                                        <span className="donor-icon">
                                            👤
                                        </span>

                                        <span>
                                            Donated by:{" "}
                                            <strong>
                                                {donation.donor?.fullName ||
                                                    "Unknown Donor"}
                                            </strong>
                                        </span>

                                    </div>


                                    {/* QUANTITY + EXPIRY */}

                                    <div className="donation-info">

                                        {/* QUANTITY */}

                                        <div>

                                            <span className="info-label">
                                                Quantity
                                            </span>

                                            <strong>
                                                {donation.quantity}
                                            </strong>

                                        </div>


                                        {/* EXPIRY */}

                                        <div>

                                            <span className="info-label">
                                                Expiry
                                            </span>

                                            <strong>
                                                {donation.expiryTime}
                                            </strong>

                                        </div>

                                    </div>


                                    {/* ADDRESS */}

                                    <div className="address">

                                        <span>
                                            📍
                                        </span>

                                        <p>
                                            {donation.pickupAddress}
                                        </p>

                                    </div>


                                    {/* STATUS */}

                                    <span className="available-badge">
                                        AVAILABLE
                                    </span>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </section>

        </div>
    );
}

export default Donations;