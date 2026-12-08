import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function DonorLogin() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        setMessage("");

        try {

            const response = await fetch(
               `${process.env.REACT_APP_API_URL || "http://localhost:8080/api"}/users/login`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: email,
                        password: password
                    })

                }
            );

            if (response.ok) {

            const user = await response.json();

            localStorage.setItem(
            "user",
             JSON.stringify(user)
            );

            setMessage("✅ Login Successful");

            setMessageType("success");

            setTimeout(() => {

            navigate("/donor-dashboard");

            }, 1500);

            }
            else {

                const errorMessage = await response.text();

                setMessage("❌ " + errorMessage);

                setMessageType("error");

            }

        }
        catch (error) {

            console.log(error);

            setMessage("❌ Server Error. Please try again.");

            setMessageType("error");

        }

    };

    return (

        <div className="login-container">

            <div className="login-box">

                <h1>🍱 Donor Login</h1>

                {message && (

                    <div className={`message ${messageType}`}>

                        {message}

                    </div>

                )}

                <form onSubmit={handleLogin}>

                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">

                        Login

                    </button>

                </form>

                <p>

                    Don't have an account?

                    <Link to="/donor-register">

                        Register

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default DonorLogin;