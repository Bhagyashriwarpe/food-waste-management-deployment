import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    useLocation
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import LoginChoice from "./pages/LoginChoice";

import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminDashboard from "./admin/AdminDashboard";

import DonorLogin from "./pages/DonorLogin";
import DonorRegister from "./pages/DonorRegister";

import NgoLogin from "./pages/NgoLogin";
import NgoRegister from "./pages/NgoRegister";

import DonorDashboard from "./donor/DonorDashboard";
import AddDonation from "./donor/AddDonation";

import NgoDashboard from "./ngo/NgoDashboard";

import Donations from "./pages/Donations";
import About from "./pages/About";
import Contact from "./pages/Contact";

function Layout() {

    const location = useLocation();

    const hideNavbar = [
        "/donor-dashboard",
        "/add-donation",
        "/admin-dashboard",
        "/ngo-dashboard"
    ].includes(location.pathname);

    return (
        <>
            {!hideNavbar && <Navbar />}

            <Routes>

                {/* Home */}
                <Route
                    path="/"
                    element={<Home />}
                />

                {/* Login Choice */}
                <Route
                    path="/login"
                    element={<LoginChoice />}
                />

                {/* ---------------- LOGIN ---------------- */}

                <Route
                path="/admin-login"
                element={<AdminLogin />}
                />

                <Route
                    path="/ngo-login"
                    element={<NgoLogin />}
                />

                <Route
                    path="/donor-login"
                    element={<DonorLogin />}
                />

                {/* ---------------- DASHBOARD ---------------- */}

                <Route
                path="/donor-dashboard"
                element={<DonorDashboard />}
                />

                <Route
                path="/ngo-dashboard"
                element={<NgoDashboard />}
                 />

                <Route
                path="/admin-dashboard"
                element={<AdminDashboard />}
               />

                {/* ---------------- DONATION ---------------- */}

                <Route
                    path="/add-donation"
                    element={<AddDonation />}
                />

                {/* ---------------- REGISTER ---------------- */}

                <Route
                path="/admin-register"
                element={<AdminRegister />}
                />

                <Route
                    path="/ngo-register"
                    element={<NgoRegister />}
                />

                <Route
                    path="/donor-register"
                    element={<DonorRegister />}
                />

                {/* ---------------- OTHER ---------------- */}

                <Route
                path="/donations"
                element={<Donations />}
                />

                <Route
                path="/about"
                element={<About />}
               />

                <Route
                path="/contact"
                element={<Contact />}
                />

            </Routes>
        </>
    );
}

function App() {

    return (
        <BrowserRouter>
            <Layout />
        </BrowserRouter>
    );
}

export default App;