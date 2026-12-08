import React, { useState } from "react";
import "./Contact.css";

function Contact() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    const handleSubmit = (e) => {

        e.preventDefault();

        alert("Thank you for contacting Foodcare!");

        setForm({
            name: "",
            email: "",
            subject: "",
            message: ""
        });

    };


    return (

        <div className="contact-page">

            {/* HERO */}

            <section className="contact-hero">

                <h1>Contact Us</h1>

                <p>
                    Have a question or want to know more about Foodcare?
                    We'd love to hear from you.
                </p>

            </section>


            {/* CONTACT CONTENT */}

            <section className="contact-container">


                {/* INFORMATION */}

                <div className="contact-info">

                    <h2>Get In Touch</h2>

                    <p>
                        If you have any questions, suggestions or
                        feedback, feel free to contact us.
                    </p>


                    <div className="contact-item">

                        <div className="contact-icon">
                            📧
                        </div>

                        <div>
                            <h3>Email</h3>
                            <p>foodcare@gmail.com</p>
                        </div>

                    </div>


                    <div className="contact-item">

                        <div className="contact-icon">
                            📞
                        </div>

                        <div>
                            <h3>Phone</h3>
                            <p>+91 XXXXX XXXXX</p>
                        </div>

                    </div>


                    <div className="contact-item">

                        <div className="contact-icon">
                            📍
                        </div>

                        <div>
                            <h3>Location</h3>
                            <p>Pune, Maharashtra, India</p>
                        </div>

                    </div>

                </div>


                {/* FORM */}

                <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                >

                    <h2>Send Us a Message</h2>


                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />


                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />


                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                    />


                    <textarea
                        name="message"
                        placeholder="Your Message"
                        rows="6"
                        value={form.message}
                        onChange={handleChange}
                        required
                    />


                    <button type="submit">
                        Send Message
                    </button>

                </form>

            </section>

        </div>
    );
}

export default Contact;