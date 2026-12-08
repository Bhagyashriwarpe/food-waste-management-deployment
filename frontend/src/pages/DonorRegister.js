import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function DonorRegister() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        fullName: "",
        email: "",
        password: "",
        phone: "",
        address: ""
    });

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };

    const handleRegister = async (e) => {

        e.preventDefault();

        setMessage("");

        const userData = {
            ...user,
            role: "DONOR"
        };

        try {

            const response = await fetch(
                `${process.env.REACT_APP_API_URL || "http://localhost:8080/api"}/users/register`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(userData)
                }
            );

            if (response.ok) {

                setMessage("✅ Registration Successful");
                setMessageType("success");

                setTimeout(() => {
                    navigate("/donor-login");
                }, 1500);

            } else {

                const error = await response.text();

                setMessage(error);
                setMessageType("error");

            }

        } catch (error) {

            console.log(error);

            setMessage("❌ Server Error. Please try again.");
            setMessageType("error");

        }

    };

    return (

        <div className="register-container">

            <div className="register-box">

                <h1>🍱 Donor Registration</h1>

                {message && (
                    <div className={`message ${messageType}`}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleRegister}>

                    <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name"
                        value={user.fullName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={user.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={user.password}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={user.phone}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="address"
                        placeholder="Address"
                        value={user.address}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Register
                    </button>

                </form>

                <p>
                    Already have an account?{" "}
                    <Link to="/donor-login">
                        Login
                    </Link>
                </p>

            </div>

        </div>

    );

}

export default DonorRegister;