
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import UpdateDonation from "./UpdateDonation";
import "./DonorDashboard.css";

function DonorDashboard() {

    const [donations, setDonations] = useState([]);
    const [requests, setRequests] = useState([]);
    const [feedbacks, setFeedbacks] = useState([]);
    const [selectedDonation, setSelectedDonation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [feedbackLoading, setFeedbackLoading] = useState(false);
    const [requestLoading, setRequestLoading] = useState(false);

    const navigate = useNavigate();

    // GET LOGGED-IN DONOR
    const user = JSON.parse(localStorage.getItem("user"));
    const donorId = user?.id;

    // DONATION STATUS ORDER
    const statusOrder = {
        AVAILABLE: 1,
        ACCEPTED: 2,
        PICKED_UP: 3,
        COMPLETED: 4,
        EXPIRED: 5
    };

    // LOAD DONATIONS + REQUESTS + FEEDBACK
    const loadData = useCallback(() => {

        if (!donorId) {
            setLoading(false);
            setFeedbackLoading(false);
            return;
        }

        setLoading(true);
        setFeedbackLoading(true);

        Promise.all([
            API.get(`/donations/donor/${donorId}`),
            API.get("/requests/all")
        ])

            .then(async ([donationRes, requestRes]) => {

                // DONATIONS
                const donorDonations = donationRes.data;
                setDonations(donorDonations);

                // ONLY REQUESTS FOR THIS DONOR'S DONATIONS
                const donorRequests = requestRes.data.filter((request) => {
                    return (
                        request.donation &&
                        request.donation.donor &&
                        request.donation.donor.id === donorId
                    );
                });

                setRequests(donorRequests);

                // LOAD FEEDBACK FOR DONOR'S DONATIONS
                if (donorDonations.length === 0) {
                    setFeedbacks([]);
                    return;
                }

                const feedbackResponses = await Promise.all(
                    donorDonations.map((donation) =>
                        API.get(`/feedback/donation/${donation.id}`)
                    )
                );

                const allFeedbacks = feedbackResponses.flatMap(
                    response => response.data
                );

                setFeedbacks(allFeedbacks);

            })

            .catch((err) => {
                console.log("Error loading donor dashboard:", err);
            })

            .finally(() => {
                setLoading(false);
                setFeedbackLoading(false);
            });

    }, [donorId]);

    // LOAD DATA WHEN DONOR ID CHANGES
    useEffect(() => {
        if (donorId) {
            loadData();
        } else {
            setLoading(false);
        }
    }, [donorId, loadData]);

    // DELETE DONATION
    const deleteDonation = (id) => {

        const confirmDelete = window.confirm("Delete this donation?");

        if (!confirmDelete) {
            return;
        }

        API.delete(`/donations/${id}`)

            .then(() => {
                alert("Donation deleted successfully");
                loadData();
            })

            .catch((err) => {
                console.log("Delete error:", err);

                alert(
                    err.response?.data ||
                    "Unable to delete donation"
                );
            });

    };

    // ACCEPT NGO REQUEST
    const acceptRequest = (requestId) => {

        const confirmAccept = window.confirm(
            "Are you sure you want to accept this food request?"
        );

        if (!confirmAccept) {
            return;
        }

        setRequestLoading(true);

        API.put(`/requests/accept/${requestId}`)

            .then(() => {
                alert("Request accepted successfully");
                loadData();
            })

            .catch((err) => {
                console.log("Accept request error:", err);

                alert(
                    err.response?.data ||
                    "Unable to accept request"
                );
            })

            .finally(() => {
                setRequestLoading(false);
            });

    };

    // REJECT NGO REQUEST
    const rejectRequest = (requestId) => {

        const confirmReject = window.confirm(
            "Are you sure you want to reject this food request?"
        );

        if (!confirmReject) {
            return;
        }

        setRequestLoading(true);

        API.put(`/requests/reject/${requestId}`)

            .then(() => {
                alert("Request rejected");
                loadData();
            })

            .catch((err) => {
                console.log("Reject request error:", err);

                alert(
                    err.response?.data ||
                    "Unable to reject request"
                );
            })

            .finally(() => {
                setRequestLoading(false);
            });

    };

    // LOGOUT
    const logout = () => {
        localStorage.removeItem("user");
        navigate("/login");
    };

    // SORT DONATIONS
    const sortedDonations = [...donations].sort((a, b) => {
        return (
            (statusOrder[a.status] || 99) -
            (statusOrder[b.status] || 99)
        );
    });

    // PENDING REQUEST COUNT
    const pendingRequests = requests.filter(
        request => request.status === "PENDING"
    );

    // RETURN UI
    return (

        <div className="dashboard">

            {/* HEADER */}
            <div className="dashboard-header">

                <div>
                    <h1>
                        Welcome, {user?.fullName} 👋
                    </h1>

                    <p>
                        Manage your food donations and help
                        reduce food waste.
                    </p>
                </div>

                <div className="header-buttons">

                    <button
                        className="add-btn"
                        onClick={() => navigate("/add-donation")}
                    >
                        + Add Donation
                    </button>

                    <button
                        className="logout"
                        onClick={logout}
                    >
                        Logout
                    </button>

                </div>

            </div>

            {/* DASHBOARD CARDS */}
            <div className="cards">

                <div className="card">
                    <h2>{donations.length}</h2>
                    <p>Total Donations</p>
                </div>

                <div className="card">
                    <h2>
                        {
                            donations.filter(
                                d => d.status === "AVAILABLE"
                            ).length
                        }
                    </h2>
                    <p>Available Food</p>
                </div>

                <div className="card">
                    <h2>
                        {
                            donations.filter(
                                d => d.status === "COMPLETED"
                            ).length
                        }
                    </h2>
                    <p>Completed</p>
                </div>

                <div className="card">
                    <h2>{pendingRequests.length}</h2>
                    <p>Pending Requests</p>
                </div>

            </div>

            {/* MY DONATIONS */}
            <h2 className="title">
                My Donations
            </h2>

            {
                loading ?

                    (
                        <h3>Loading donations...</h3>
                    )

                    :

                    donations.length === 0 ?

                        (
                            <h3>No donations added yet.</h3>
                        )

                        :

                        (

                            <table>

                                <thead>
                                    <tr>
                                        <th>Food Name</th>
                                        <th>Quantity</th>
                                        <th>Expiry</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {
                                        sortedDonations.map((d) => (

                                            <tr key={d.id}>

                                                <td>{d.foodName}</td>
                                                <td>{d.quantity}</td>
                                                <td>{d.expiryTime}</td>

                                                <td>
                                                    <span className={`status ${d.status}`}>
                                                        {d.status}
                                                    </span>
                                                </td>

                                                <td>

                                                    {
                                                        d.status === "AVAILABLE" &&

                                                        <>
                                                            <button
                                                                className="update"
                                                                onClick={() =>
                                                                    setSelectedDonation(d)
                                                                }
                                                            >
                                                                Update
                                                            </button>

                                                            <button
                                                                className="delete"
                                                                onClick={() =>
                                                                    deleteDonation(d.id)
                                                                }
                                                            >
                                                                Delete
                                                            </button>
                                                        </>

                                                    }

                                                    {
                                                        d.status !== "AVAILABLE" &&

                                                        <button
                                                            className="delete"
                                                            onClick={() =>
                                                                deleteDonation(d.id)
                                                            }
                                                        >
                                                            Delete
                                                        </button>
                                                    }

                                                </td>

                                            </tr>

                                        ))
                                    }

                                </tbody>

                            </table>

                        )
            }

            {/* NGO REQUESTS */}
            <h2 className="title">
                NGO Requests
            </h2>

            {
                requests.length === 0 ?

                    (
                        <h3>No NGO requests yet.</h3>
                    )

                    :

                    (

                        <table>

                            <thead>
                                <tr>
                                    <th>Food</th>
                                    <th>NGO</th>
                                    <th>Requested Quantity</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {
                                    requests.map((request) => {

                                        // GET DONATION UNIT
                                        const quantity =
                                            request.donation?.quantity || "";

                                        const quantityParts =
                                            quantity.trim().split(/\s+/);

                                        const unit =
                                            quantityParts.slice(1).join(" ");

                                        return (

                                            <tr key={request.requestId}>

                                                <td>
                                                    <strong>
                                                        {request.donation?.foodName}
                                                    </strong>
                                                </td>

                                                <td>
                                                    {request.ngo?.fullName}
                                                </td>

                                                <td>
                                                    {request.requestedQuantity}{" "}
                                                    {unit}
                                                </td>

                                                <td>
                                                    <span className={`status ${request.status}`}>
                                                        {request.status}
                                                    </span>
                                                </td>

                                                <td>

                                                    {
                                                        request.status === "PENDING" &&

                                                        <>
                                                            <button
                                                                className="accept-request-btn"
                                                                disabled={requestLoading}
                                                                onClick={() =>
                                                                    acceptRequest(request.requestId)
                                                                }
                                                            >
                                                                Accept
                                                            </button>

                                                            <button
                                                                className="reject-request-btn"
                                                                disabled={requestLoading}
                                                                onClick={() =>
                                                                    rejectRequest(request.requestId)
                                                                }
                                                            >
                                                                Reject
                                                            </button>
                                                        </>

                                                    }

                                                    {
                                                        request.status === "ACCEPTED" &&
                                                        <span>Request Accepted</span>
                                                    }

                                                    {
                                                        request.status === "REJECTED" &&
                                                        <span>Request Rejected</span>
                                                    }

                                                </td>

                                            </tr>

                                        );

                                    })
                                }

                            </tbody>

                        </table>

                    )
            }

            {/* NGO FEEDBACK */}
            <h2 className="title">
                NGO Feedback
            </h2>

            {
                feedbackLoading ?

                    (
                        <h3>Loading feedback...</h3>
                    )

                    :

                    feedbacks.length === 0 ?

                        (
                            <h3>No feedback received yet.</h3>
                        )

                        :

                        (

                            <table>

                                <thead>
                                    <tr>
                                        <th>Food</th>
                                        <th>NGO</th>
                                        <th>Rating</th>
                                        <th>Comment</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {
                                        feedbacks.map((feedback) => (

                                            <tr key={feedback.feedbackId}>

                                                <td>
                                                    <strong>
                                                        {feedback.donation?.foodName}
                                                    </strong>
                                                </td>

                                                <td>
                                                    {feedback.ngo?.fullName}
                                                </td>

                                                <td>

                                                    <span className="rating">
                                                        {"★".repeat(feedback.rating || 0)}
                                                    </span>

                                                    {" "}

                                                    {feedback.rating}/5

                                                </td>

                                                <td>
                                                    {feedback.comment}
                                                </td>

                                                <td>
                                                    {
                                                        feedback.feedbackTime
                                                            ?
                                                            new Date(
                                                                feedback.feedbackTime
                                                            ).toLocaleString()
                                                            :
                                                            "-"
                                                    }
                                                </td>

                                            </tr>

                                        ))
                                    }

                                </tbody>

                            </table>

                        )
            }

            {/* UPDATE DONATION POPUP */}
            {
                selectedDonation &&

                (

                    <div className="popup">

                        <UpdateDonation

                            donation={selectedDonation}

                            refresh={loadData}

                            close={() =>
                                setSelectedDonation(null)
                            }

                        />

                    </div>

                )

            }

        </div>

    );

}

export default DonorDashboard;
