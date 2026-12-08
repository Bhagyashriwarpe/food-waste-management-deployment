import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./NgoLogin.css";

function NgoLogin() {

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

                if (user.role !== "NGO") {

                    alert("This is not an NGO account.");
                    return;

                }

                localStorage.setItem(
                    "user",
                    JSON.stringify(user)
                );

                alert("Login Successful");

                navigate("/ngo-dashboard");

            })

            .catch((err) => {

                console.log(err);

                alert("Invalid Email or Password");

            });

    };

    return (

        <div className="ngo-login-container">

            <form
                className="ngo-login-box"
                onSubmit={login}
            >

                <h1>NGO Login</h1>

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

                <p>

                    Don't have an account?

                    <span
                        onClick={() => navigate("/ngo-register")}
                    >
                        Register
                    </span>

                </p>

            </form>

        </div>

    );

}

export default NgoLogin;