import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar(){

    return(

        <nav className="navbar">

            {/* Logo */}
            <div className="logo">
                Foodcare
            </div>


            {/* Navigation Links */}
            <ul className="nav-links">

                <li>
                    <Link to="/">
                        Home
                    </Link>
                </li>


                <li>
                    <Link to="/donations">
                        Donations
                    </Link>
                </li>


                <li>
                    <Link to="/about">
                        About
                    </Link>
                </li>


                <li>
                    <Link to="/contact">
                        Contact
                    </Link>
                </li>



                {/* Login Dropdown */}
                <li className="dropdown">

                    <span className="drop-btn">
                        Login ▾
                    </span>


                    <div className="dropdown-menu">

                        <Link to="/admin-login">
                            Admin Login
                        </Link>


                        <Link to="/ngo-login">
                            NGO Login
                        </Link>


                        <Link to="/donor-login">
                            Donor Login
                        </Link>

                    </div>

                </li>




                {/* Register Dropdown */}
                <li className="dropdown">

                    <span className="drop-btn">
                        Register ▾
                    </span>


                    <div className="dropdown-menu">


                        <Link to="/admin-register">
                            Admin Register
                        </Link>


                        <Link to="/ngo-register">
                            NGO Register
                        </Link>


                        <Link to="/donor-register">
                            Donor Register
                        </Link>


                    </div>


                </li>


            </ul>


        </nav>

    );

}

export default Navbar;