import React from "react";
import { Link } from "react-router-dom";
import "./LoginChoice.css";


function LoginChoice(){

    return(

        <div className="login-choice">


            <h1>
                Choose Login Type
            </h1>


            <p>
                Select your role to continue
            </p>



            <div className="login-cards">


                {/* Admin Login */}

                <div className="login-card">

                    <h2>
                        👨‍💼 Admin
                    </h2>

                    <p>
                        Manage users, donations and system activities.
                    </p>

                    <Link 
                        to="/admin-login"
                        className="login-btn"
                    >
                        Admin Login
                    </Link>

                </div>




                {/* NGO Login */}

                <div className="login-card">

                    <h2>
                        🤝 NGO
                    </h2>

                    <p>
                        Accept food donations and help communities.
                    </p>

                    <Link 
                        to="/ngo-login"
                        className="login-btn"
                    >
                        NGO Login
                    </Link>

                </div>




                {/* Donor Login */}

                <div className="login-card">

                    <h2>
                        🍱 Donor
                    </h2>

                    <p>
                        Donate surplus food and track donations.
                    </p>

                    <Link 
                        to="/donor-login"
                        className="login-btn"
                    >
                        Donor Login
                    </Link>

                </div>


            </div>


        </div>

    );

}


export default LoginChoice;