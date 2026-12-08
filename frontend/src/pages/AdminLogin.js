import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function AdminLogin() {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const login = (e) => {
        e.preventDefault();

        API.post("/users/login", loginData)
            .then((res) => {

                const user = res.data;

                if (user.role !== "ADMIN") {
                    alert("This is not an Admin account");
                    return;
                }

                localStorage.setItem(
                    "user",
                    JSON.stringify(user)
                );

                alert("Admin Login Successful");

                navigate("/admin-dashboard");
            })
            .catch(() => {
                alert("Invalid Email or Password");
            });
    };

    return (
        <div className="ngo-login-container">
            <form className="ngo-login-box" onSubmit={login}>

                <h1>Admin Login</h1>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={loginData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={loginData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    Login
                </button>

            </form>
        </div>
    );
}

export default AdminLogin;