import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./NgoRegister.css";

function NgoRegister() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        fullName: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        role: "NGO"
    });

    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        });

    };

    const register = (e) => {

        e.preventDefault();

        API.post("/users/register", user)

            .then(() => {

                alert("NGO Registered Successfully");

                navigate("/ngo-login");

            })

            .catch((err) => {
                console.log("NGO Registration Error:", err);

                if (err.response) {
                    console.log("Status:", err.response.status);
                    console.log("Response:", err.response.data);

                    alert(
                        "Registration Failed: " +
                        (err.response.data?.message ||
                            err.response.data ||
                            "Server error")
                    );
                } else {
                    alert("Backend is not reachable");
                }
            });

    };

    return (

        <div className="ngo-register-container">

            <form
                className="ngo-register-box"
                onSubmit={register}
            >

                <h1>NGO Registration</h1>

                <input
                    type="text"
                    name="fullName"
                    placeholder="NGO Name"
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

                <p>

                    Already have an account?

                    <span
                        onClick={() => navigate("/ngo-login")}
                    >
                        Login
                    </span>

                </p>

            </form>

        </div>

    );

}

export default NgoRegister;