import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function AdminRegister() {

    const navigate = useNavigate();

    const [admin, setAdmin] = useState({
        fullName: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        role: "ADMIN"
    });

    const handleChange = (e) => {
        setAdmin({
            ...admin,
            [e.target.name]: e.target.value
        });
    };

    const register = (e) => {

        e.preventDefault();

        API.post("/users/register", admin)
            .then(() => {

                alert("Admin Registered");

                navigate("/admin-login");
            })
            .catch((err) => {
    console.log("Registration Error:", err);

    if (err.response) {
        console.log("Status:", err.response.status);
        console.log("Data:", err.response.data);

        alert(
            "Registration Failed: " +
            (err.response.data?.message ||
             err.response.data ||
             "Server error")
        );
    } else {
        alert("Registration Failed: Backend is not reachable");
    }
});
    };

    return (

        <div className="ngo-register-container">

            <form className="ngo-register-box" onSubmit={register}>

                <h1>Admin Register</h1>

                <input
                    type="text"
                    name="fullName"
                    placeholder="Name"
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="address"
                    placeholder="Address"
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Register
                </button>

            </form>

        </div>
    );
}

export default AdminRegister;