import React, { useState } from "react";
import "./Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully ✅");

    setFormData({
      name: "",
      phone: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">

      {/* 🔹 About Section */}
      <div className="contact-about">
        <h1>Contact Queen Kitchen Mart </h1>
        <p>
          We are always ready to serve you with fresh groceries
          and daily kitchen essentials. Feel free to contact us
          anytime during working hours.
        </p>
      </div>

      {/* 🔹 Contact Info Flex Section */}
      <div className="contact-info">

        <div className="info-box">
          <h3>📞 Phone</h3>
          <p>+91 98765 43210</p>
        </div>

        <div className="info-box">
          <h3>📍 Address</h3>
          <p>123 Main Street, Madathukulam, Tamil Nadu</p>
        </div>

        <div className="info-box">
          <h3>⏰ Working Hours</h3>
          <p>Mon - Sat: 8:00 AM - 9:00 PM</p>
          <p>Sunday: 9:00 AM - 6:00 PM</p>
        </div>

      </div>

      {/* 🔹 Contact Form */}
      <form className="contact-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Enter Your Phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit">Send Message</button>

      </form>

    </div>
  );
}

export default Contact;