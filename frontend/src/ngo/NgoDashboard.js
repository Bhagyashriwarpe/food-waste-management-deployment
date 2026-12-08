import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./NgoDashboard.css";

function NgoDashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const [availableDonations, setAvailableDonations] = useState([]);
    const [acceptedDonations, setAcceptedDonations] = useState([]);

    const [loading, setLoading] = useState(true);

    // =========================================================
    // REQUEST POPUP
    // =========================================================

    const [selectedDonation, setSelectedDonation] = useState(null);
    const [requestedQuantity, setRequestedQuantity] = useState("");

    // =========================================================
    // FEEDBACK POPUP
    // =========================================================

    const [selectedRequest, setSelectedRequest] = useState(null);
    const [feedbackRating, setFeedbackRating] = useState(5);
    const [feedbackComment, setFeedbackComment] = useState("");
    const [feedbackSubmitting, setFeedbackSubmitting] = useState(false);


    // =========================================================
    // LOAD DATA
    // =========================================================

    useEffect(() => {

        if (user?.id) {
            loadData();
        }

    }, [user?.id]);


    // =========================================================
    // LOAD NGO DATA
    // =========================================================

    const loadData = () => {

        setLoading(true);

        Promise.all([
            API.get("/donations/available"),
            API.get(`/requests/ngo/${user.id}`)
        ])

        .then(([availableRes, requestRes]) => {

            setAvailableDonations(availableRes.data);
            setAcceptedDonations(requestRes.data);

        })

        .catch((err) => {

            console.log(
                "Error loading NGO data:",
                err
            );

        })

        .finally(() => {

            setLoading(false);

        });

    };


    // =========================================================
    // GET QUANTITY DETAILS
    // =========================================================

    const getQuantityDetails = (quantityString) => {

        if (!quantityString) {

            return {
                quantity: 0,
                unit: ""
            };

        }

        const parts =
            quantityString
                .trim()
                .split(/\s+/);

        const quantity =
            parseFloat(parts[0]);

        const unit =
            parts
                .slice(1)
                .join(" ");

        return {
            quantity: quantity,
            unit: unit
        };

    };


    // =========================================================
    // OPEN REQUEST POPUP
    // =========================================================

    const openRequestPopup = (donation) => {

        setSelectedDonation(donation);

        setRequestedQuantity("");

    };


    // =========================================================
    // CLOSE REQUEST POPUP
    // =========================================================

    const closeRequestPopup = () => {

        setSelectedDonation(null);

        setRequestedQuantity("");

    };


    // =========================================================
    // SEND REQUEST
    // =========================================================

    const submitRequest = () => {

        if (!selectedDonation) {
            return;
        }

        const quantityDetails =
            getQuantityDetails(
                selectedDonation.quantity
            );

        const availableQuantity =
            quantityDetails.quantity;

        const unit =
            quantityDetails.unit;

        const requested =
            parseFloat(requestedQuantity);


        if (!requestedQuantity) {

            alert(
                "Please enter required quantity"
            );

            return;

        }


        if (
            isNaN(requested) ||
            requested <= 0
        ) {

            alert(
                "Please enter a valid quantity"
            );

            return;

        }


        if (
            requested >
            availableQuantity
        ) {

            alert(
                `You cannot request more than ${availableQuantity} ${unit}.`
            );

            return;

        }


        const request = {

            donation: {
                id: selectedDonation.id
            },

            ngo: {
                id: user.id
            },

            requestedQuantity: requested

        };


        API.post(
            "/requests/create",
            request
        )

        .then(() => {

            alert(
                "Request Sent Successfully"
            );

            closeRequestPopup();

            loadData();

        })

        .catch((err) => {

            console.log(
                "Request error:",
                err
            );

            if (err.response) {

                alert(
                    err.response.data ||
                    "Request Failed"
                );

            } else {

                alert(
                    "Request Failed"
                );

            }

        });

    };


    // =========================================================
    // CONFIRM PICKUP
    // =========================================================

    const confirmPickup = (requestId) => {

        const confirmPickup =
            window.confirm(
                "Have you physically picked up the food from the donor?"
            );

        if (!confirmPickup) {
            return;
        }


        API.put(
            `/requests/pickup/${requestId}`
        )

        .then(() => {

            alert(
                "Pickup confirmed successfully!"
            );

            loadData();

        })

        .catch((err) => {

            console.log(
                "Pickup error:",
                err
            );

            if (err.response) {

                alert(
                    err.response.data ||
                    "Unable to confirm pickup."
                );

            } else {

                alert(
                    "Unable to confirm pickup."
                );

            }

        });

    };


    // =========================================================
    // COMPLETE DONATION
    // =========================================================

    const completeDonation = (requestId) => {

        const confirmComplete =
            window.confirm(
                "Have you received the food successfully? Complete this donation?"
            );

        if (!confirmComplete) {
            return;
        }


        API.put(
            `/requests/complete/${requestId}`
        )

        .then(() => {

            alert(
                "Donation process completed successfully!"
            );

            loadData();

        })

        .catch((err) => {

            console.log(
                "Complete donation error:",
                err
            );

            if (err.response) {

                alert(
                    err.response.data ||
                    "Unable to complete donation."
                );

            } else {

                alert(
                    "Unable to complete donation."
                );

            }

        });

    };


    // =========================================================
    // OPEN FEEDBACK POPUP
    // =========================================================

    const openFeedbackPopup = (request) => {

        setSelectedRequest(request);

        setFeedbackRating(5);

        setFeedbackComment("");

    };


    // =========================================================
    // CLOSE FEEDBACK POPUP
    // =========================================================

    const closeFeedbackPopup = () => {

        setSelectedRequest(null);

        setFeedbackRating(5);

        setFeedbackComment("");

        setFeedbackSubmitting(false);

    };


    // =========================================================
    // SUBMIT FEEDBACK
    // =========================================================

    const submitFeedback = () => {

        if (!selectedRequest) {
            return;
        }


        if (!feedbackComment.trim()) {

            alert(
                "Please enter your feedback."
            );

            return;

        }


        const feedback = {

            donation: {
                id: selectedRequest.donation?.id
            },

            ngo: {
                id: user.id
            },

            rating: Number(feedbackRating),

            comment: feedbackComment.trim()

        };


        setFeedbackSubmitting(true);


        API.post(
            "/feedback/add",
            feedback
        )

        .then(() => {

            alert(
                "Feedback submitted successfully!"
            );

            closeFeedbackPopup();

        })

        .catch((err) => {

            console.log(
                "Feedback error:",
                err
            );

            if (err.response) {

                alert(
                    err.response.data ||
                    "Feedback submission failed."
                );

            } else {

                alert(
                    "Feedback submission failed."
                );

            }

            setFeedbackSubmitting(false);

        });

    };


    // =========================================================
    // LOGOUT
    // =========================================================

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };


    // =========================================================
    // RETURN UI
    // =========================================================

    return (

        <div className="ngo-dashboard">


            {/* =================================================
                HEADER
            ================================================= */}

            <div className="ngo-header">

                <div>

                    <h1>
                        Welcome, {user?.fullName} 👋
                    </h1>

                    <p>
                        Help distribute food to people in need.
                    </p>

                </div>


                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    Logout
                </button>

            </div>


            {/* =================================================
                CARDS
            ================================================= */}

            <div className="ngo-cards">

                <div className="ngo-card">

                    <h2>
                        {availableDonations.length}
                    </h2>

                    <p>
                        Available Donations
                    </p>

                </div>


                <div className="ngo-card">

                    <h2>
                        {acceptedDonations.length}
                    </h2>

                    <p>
                        My Requests
                    </p>

                </div>

            </div>


            {/* =================================================
                AVAILABLE DONATIONS
            ================================================= */}

            <h2 className="section-title">
                Available Donations
            </h2>


            {
                loading

                ?

                (
                    <h3>
                        Loading...
                    </h3>
                )

                :

                availableDonations.length === 0

                ?

                (
                    <h3>
                        No available donations.
                    </h3>
                )

                :

                (

                    <table>

                        <thead>

                            <tr>

                                <th>
                                    Food
                                </th>

                                <th>
                                    Quantity
                                </th>

                                <th>
                                    Expiry
                                </th>

                                <th>
                                    Pickup Address
                                </th>

                                <th>
                                    Action
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                        {
                            availableDonations.map(
                                (d) => (

                                    <tr key={d.id}>

                                        <td>
                                            {d.foodName}
                                        </td>

                                        <td>
                                            {d.quantity}
                                        </td>

                                        <td>
                                            {d.expiryTime}
                                        </td>

                                        <td>
                                            {d.pickupAddress}
                                        </td>

                                        <td>

                                            <button
                                                className="accept-btn"
                                                onClick={() =>
                                                    openRequestPopup(d)
                                                }
                                            >
                                                Request Food
                                            </button>

                                        </td>

                                    </tr>

                                )
                            )
                        }

                        </tbody>

                    </table>

                )
            }


            {/* =================================================
                MY REQUESTS
            ================================================= */}

            <h2 className="section-title">
                My Requests
            </h2>


            {
                acceptedDonations.length === 0

                ?

                (
                    <h3>
                        No requests yet.
                    </h3>
                )

                :

                (

                    <table>

                        <thead>

                            <tr>

                                <th>
                                    Food
                                </th>

                                <th>
                                    Requested Qty
                                </th>

                                <th>
                                    Status
                                </th>

                                <th>
                                    Action
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                        {
                            acceptedDonations.map(
                                (r) => {

                                    const quantityDetails =
                                        getQuantityDetails(
                                            r.donation?.quantity
                                        );


                                    return (

                                        <tr
                                            key={r.requestId}
                                        >

                                            <td>
                                                {
                                                    r.donation
                                                        ?.foodName
                                                }
                                            </td>


                                            <td>

                                                {
                                                    r.requestedQuantity
                                                }

                                                {" "}

                                                {
                                                    quantityDetails.unit
                                                }

                                            </td>


                                            <td>

                                                <span className="status">

                                                    {
                                                        r.status
                                                    }

                                                </span>

                                            </td>


                                            <td>

                                                {/* ================================
                                                    PENDING
                                                ================================= */}

                                                {
                                                    r.status === "PENDING" && (

                                                        <span>
                                                            Waiting for donor
                                                        </span>

                                                    )
                                                }


                                                {/* ================================
                                                    ACCEPTED
                                                ================================= */}

                                                {
                                                    r.status === "ACCEPTED" && (

                                                        <button
                                                            className="accept-btn"
                                                            onClick={() =>
                                                                confirmPickup(
                                                                    r.requestId
                                                                )
                                                            }
                                                        >
                                                            Confirm Pickup
                                                        </button>

                                                    )
                                                }


                                                {/* ================================
                                                    PICKED UP
                                                ================================= */}

                                                {
                                                    r.status === "PICKED_UP" && (

                                                        <button
                                                            className="send-request-btn"
                                                            onClick={() =>
                                                                completeDonation(
                                                                    r.requestId
                                                                )
                                                            }
                                                        >
                                                            Complete Donation
                                                        </button>

                                                    )
                                                }


                                                {/* ================================
                                                    COMPLETED
                                                ================================= */}

                                                {
                                                    r.status === "COMPLETED" && (

                                                        <button
                                                            className="feedback-btn"
                                                            onClick={() =>
                                                                openFeedbackPopup(
                                                                    r
                                                                )
                                                            }
                                                        >
                                                            Give Feedback
                                                        </button>

                                                    )
                                                }

                                            </td>

                                        </tr>

                                    );

                                }
                            )
                        }

                        </tbody>

                    </table>

                )
            }


            {/* =================================================
                REQUEST FOOD POPUP
            ================================================= */}

            {
                selectedDonation && (

                    <div className="request-overlay">

                        <div className="request-popup">

                            <button
                                className="close-popup"
                                onClick={
                                    closeRequestPopup
                                }
                            >
                                ×
                            </button>


                            <h2>
                                Request Food
                            </h2>


                            <p className="popup-food">

                                <strong>
                                    Food:
                                </strong>

                                {" "}

                                {
                                    selectedDonation.foodName
                                }

                            </p>


                            {
                                (() => {

                                    const details =
                                        getQuantityDetails(
                                            selectedDonation.quantity
                                        );


                                    return (

                                        <>

                                            <p className="available-text">

                                                Available:

                                                <strong>

                                                    {" "}

                                                    {
                                                        details.quantity
                                                    }

                                                    {" "}

                                                    {
                                                        details.unit
                                                    }

                                                </strong>

                                            </p>


                                            <label>

                                                Required Quantity (
                                                {
                                                    details.unit
                                                }
                                                )

                                            </label>


                                            <input
                                                type="number"
                                                min="0"
                                                max={
                                                    details.quantity
                                                }
                                                step="any"
                                                value={
                                                    requestedQuantity
                                                }
                                                onChange={(e) =>
                                                    setRequestedQuantity(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder={
                                                    `Enter quantity in ${details.unit}`
                                                }
                                            />


                                            <div className="popup-buttons">

                                                <button
                                                    className="cancel-btn"
                                                    onClick={
                                                        closeRequestPopup
                                                    }
                                                >
                                                    Cancel
                                                </button>


                                                <button
                                                    className="send-request-btn"
                                                    onClick={
                                                        submitRequest
                                                    }
                                                >
                                                    Send Request
                                                </button>

                                            </div>

                                        </>

                                    );

                                })()
                            }

                        </div>

                    </div>

                )
            }


            {/* =================================================
                GIVE FEEDBACK POPUP
            ================================================= */}

            {
                selectedRequest && (

                    <div className="request-overlay">

                        <div className="request-popup feedback-popup">

                            <button
                                className="close-popup"
                                onClick={
                                    closeFeedbackPopup
                                }
                            >
                                ×
                            </button>


                            <h2>
                                Give Feedback
                            </h2>


                            <p className="popup-food">

                                <strong>
                                    Food:
                                </strong>

                                {" "}

                                {
                                    selectedRequest.donation
                                        ?.foodName
                                }

                            </p>


                            <label>
                                Rating
                            </label>


                            <select
                                value={feedbackRating}
                                onChange={(e) =>
                                    setFeedbackRating(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="5">
                                    5 - Excellent
                                </option>

                                <option value="4">
                                    4 - Very Good
                                </option>

                                <option value="3">
                                    3 - Good
                                </option>

                                <option value="2">
                                    2 - Average
                                </option>

                                <option value="1">
                                    1 - Poor
                                </option>

                            </select>


                            <label>
                                Your Feedback
                            </label>


                            <textarea
                                rows="5"
                                value={
                                    feedbackComment
                                }
                                onChange={(e) =>
                                    setFeedbackComment(
                                        e.target.value
                                    )
                                }
                                placeholder="Write your feedback here..."
                            />


                            <div className="popup-buttons">

                                <button
                                    className="cancel-btn"
                                    onClick={
                                        closeFeedbackPopup
                                    }
                                    disabled={
                                        feedbackSubmitting
                                    }
                                >
                                    Cancel
                                </button>


                                <button
                                    className="send-request-btn"
                                    onClick={
                                        submitFeedback
                                    }
                                    disabled={
                                        feedbackSubmitting
                                    }
                                >

                                    {
                                        feedbackSubmitting
                                            ? "Submitting..."
                                            : "Submit Feedback"
                                    }

                                </button>

                            </div>

                        </div>

                    </div>

                )
            }

        </div>

    );

}

export default NgoDashboard;