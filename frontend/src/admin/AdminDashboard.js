import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalUsers: 0,
        totalDonations: 0,
        totalRequests: 0,
        totalFeedbacks: 0
    });

    const [users, setUsers] = useState([]);
    const [donations, setDonations] = useState([]);
    const [requests, setRequests] = useState([]);

    useEffect(() => {
        loadDashboard();
    }, []);

    // =========================
    // LOAD DASHBOARD DATA
    // =========================

    const loadDashboard = () => {

        API.get("/admin/stats")
            .then((res) => {
                setStats(res.data);
            })
            .catch((err) => {
                console.error("Stats error:", err);
            });

        API.get("/admin/users")
            .then((res) => {
                setUsers(res.data);
            })
            .catch((err) => {
                console.error("Users error:", err);
            });

        API.get("/admin/donations")
            .then((res) => {
                setDonations(res.data);
            })
            .catch((err) => {
                console.error("Donations error:", err);
            });

        API.get("/admin/requests")
            .then((res) => {
                setRequests(res.data);
            })
            .catch((err) => {
                console.error("Requests error:", err);
            });
    };


    // =========================
    // LOGOUT
    // =========================

    const logout = () => {

        localStorage.removeItem("user");

        navigate("/admin-login");
    };


    return (

        <div className="admin-layout">

            {/* =================================================
                MAIN CONTENT
            ================================================== */}

            <main className="admin-main">


                {/* =================================================
                    TOP BAR
                ================================================== */}

                <div className="admin-topbar">

                    <div>

                        <h1>
                            Admin Dashboard
                        </h1>

                        <p>
                            Welcome back! Here's what's happening
                            with FoodCare today.
                        </p>

                    </div>


                    {/* RIGHT SIDE */}

                    <div className="admin-topbar-right">

                        <div className="admin-profile">

                            <div className="profile-avatar">
                                A
                            </div>

                            <div>

                                <strong>
                                    Administrator
                                </strong>

                                <span>
                                    System Admin
                                </span>

                            </div>

                        </div>


                        <button
                            className="top-logout-btn"
                            onClick={logout}
                        >
                            🚪 Logout
                        </button>

                    </div>

                </div>


                {/* =================================================
                    STATISTICS CARDS
                ================================================== */}

                <div className="stats-grid">


                    <div className="stat-card users-card">

                        <div className="stat-icon">
                            👥
                        </div>

                        <div>

                            <p>
                                Total Users
                            </p>

                            <h2>
                                {stats.totalUsers}
                            </h2>

                            <span>
                                Registered users
                            </span>

                        </div>

                    </div>


                    <div className="stat-card donation-card">

                        <div className="stat-icon">
                            🍱
                        </div>

                        <div>

                            <p>
                                Total Donations
                            </p>

                            <h2>
                                {stats.totalDonations}
                            </h2>

                            <span>
                                Food donations
                            </span>

                        </div>

                    </div>


                    <div className="stat-card request-card">

                        <div className="stat-icon">
                            📋
                        </div>

                        <div>

                            <p>
                                Total Requests
                            </p>

                            <h2>
                                {stats.totalRequests}
                            </h2>

                            <span>
                                Donation requests
                            </span>

                        </div>

                    </div>


                    <div className="stat-card feedback-card">

                        <div className="stat-icon">
                            💬
                        </div>

                        <div>

                            <p>
                                Total Feedback
                            </p>

                            <h2>
                                {stats.totalFeedbacks}
                            </h2>

                            <span>
                                User feedback
                            </span>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    SYSTEM OVERVIEW
                ================================================== */}

                <div className="overview-section">

                    <div className="section-title">

                        <div>

                            <h2>
                                System Overview
                            </h2>

                            <p>
                                Quick summary of your platform
                            </p>

                        </div>


                        <button
                            className="refresh-btn"
                            onClick={loadDashboard}
                        >
                            ↻ Refresh
                        </button>

                    </div>


                    <div className="overview-grid">


                        <div className="overview-box">

                            <span>
                                👥
                            </span>

                            <div>

                                <strong>
                                    {stats.totalUsers}
                                </strong>

                                <p>
                                    Active Users
                                </p>

                            </div>

                        </div>


                        <div className="overview-box">

                            <span>
                                🍱
                            </span>

                            <div>

                                <strong>
                                    {stats.totalDonations}
                                </strong>

                                <p>
                                    Food Donations
                                </p>

                            </div>

                        </div>


                        <div className="overview-box">

                            <span>
                                🤝
                            </span>

                            <div>

                                <strong>
                                    {stats.totalRequests}
                                </strong>

                                <p>
                                    NGO Requests
                                </p>

                            </div>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    USERS SECTION
                ================================================== */}

                <div
                    className="table-section"
                    id="users-section"
                >

                    <div className="section-title">

                        <div>

                            <h2>
                                Registered Users
                            </h2>

                            <p>
                                Users registered on FoodCare
                            </p>

                        </div>

                        <span className="count-badge">
                            {users.length} Users
                        </span>

                    </div>


                    <div className="table-wrapper">

                        <table className="users-table">

                            <colgroup>
                                <col className="id-column" />
                                <col className="name-column" />
                                <col className="email-column" />
                                <col className="role-column" />
                            </colgroup>


                            <thead>

                                <tr>

                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>

                                </tr>

                            </thead>


                            <tbody>

                                {users.length > 0 ? (

                                    users.map((user) => (

                                        <tr key={user.id}>

                                            <td>
                                                {user.id}
                                            </td>

                                            <td>

                                                <div className="user-name">

                                                    <div className="small-avatar">

                                                        {user.fullName
                                                            ?.charAt(0)
                                                            ?.toUpperCase()}

                                                    </div>

                                                    <span>
                                                        {user.fullName}
                                                    </span>

                                                </div>

                                            </td>

                                            <td>
                                                {user.email}
                                            </td>

                                            <td>

                                                <span
                                                    className={`role-badge ${
                                                        user.role?.toLowerCase()
                                                    }`}
                                                >
                                                    {user.role}
                                                </span>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="4"
                                            className="empty"
                                        >
                                            No users found
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>


                {/* =================================================
                    DONATIONS SECTION
                ================================================== */}

                <div
                    className="table-section"
                    id="donations-section"
                >

                    <div className="section-title">

                        <div>

                            <h2>
                                Food Donations
                            </h2>

                            <p>
                                Monitor all food donations
                            </p>

                        </div>

                        <span className="count-badge">
                            {donations.length} Donations
                        </span>

                    </div>


                    <div className="table-wrapper">

                        <table className="donations-table">

                            <colgroup>
                                <col className="id-column" />
                                <col className="food-column" />
                                <col className="quantity-column" />
                                <col className="status-column" />
                            </colgroup>


                            <thead>

                                <tr>

                                    <th>ID</th>
                                    <th>Food</th>
                                    <th>Quantity</th>
                                    <th>Status</th>

                                </tr>

                            </thead>


                            <tbody>

                                {donations.length > 0 ? (

                                    donations.map((donation) => (

                                        <tr key={donation.id}>

                                            <td>
                                                {donation.id}
                                            </td>

                                            <td>
                                                <strong>
                                                    {donation.foodName}
                                                </strong>
                                            </td>

                                            <td>
                                                {donation.quantity}
                                            </td>

                                            <td>

                                                <span
                                                    className={`status-badge ${
                                                        donation.status?.toLowerCase()
                                                    }`}
                                                >
                                                    {donation.status}
                                                </span>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="4"
                                            className="empty"
                                        >
                                            No donations found
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>


                {/* =================================================
                    REQUESTS SECTION
                ================================================== */}

                <div
                    className="table-section"
                    id="requests-section"
                >

                    <div className="section-title">

                        <div>

                            <h2>
                                Donation Requests
                            </h2>

                            <p>
                                NGO requests for food donations
                            </p>

                        </div>

                        <span className="count-badge">
                            {requests.length} Requests
                        </span>

                    </div>


                    <div className="table-wrapper">

                        <table className="requests-table">

                            <colgroup>
                                <col className="id-column" />
                                <col className="donation-column" />
                                <col className="ngo-column" />
                                <col className="quantity-column" />
                                <col className="status-column" />
                            </colgroup>


                            <thead>

                                <tr>

                                    <th>ID</th>
                                    <th>Donation</th>
                                    <th>NGO</th>
                                    <th>Quantity</th>
                                    <th>Status</th>

                                </tr>

                            </thead>


                            <tbody>

                                {requests.length > 0 ? (

                                    requests.map((request) => (

                                        <tr key={request.requestId}>

                                            <td>
                                                {request.requestId}
                                            </td>

                                            {/* FOOD NAME */}
                                            <td>
                                                {request.donation?.foodName}
                                            </td>

                                            {/* NGO NAME */}
                                            <td>
                                                {request.ngo?.fullName}
                                            </td>

                                            {/* REQUESTED QUANTITY + DONOR'S UNIT */}
                                            <td>
                                                {request.requestedQuantity}{" "}
                                                {request.donation?.quantity
                                                    ?.replace(/[0-9]/g, "")
                                                    .trim()}
                                            </td>

                                            {/* STATUS */}
                                            <td>

                                                <span
                                                    className={`status-badge ${
                                                        request.status?.toLowerCase()
                                                    }`}
                                                >
                                                    {request.status}
                                                </span>

                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>

                                        <td
                                            colSpan="5"
                                            className="empty"
                                        >
                                            No requests found
                                        </td>

                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>


            </main>

        </div>
    );
}

export default AdminDashboard;