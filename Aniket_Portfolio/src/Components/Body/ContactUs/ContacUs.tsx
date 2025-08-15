import { useState } from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    contact: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Message sent!");
  };

  return (
    <div className="contact-container">
        <h1 className="fixed-text">Contact Me</h1>
      <div className="contact-card">
        {/* Left Side - Form */}
        <div className="contact-left">
          <p>
            Always available for new opportunities if the right project comes along.
            Feel free to contact me.
          </p>
          <form onSubmit={handleSubmit}>
            <div className="row">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="row">
              <input
                type="text"
                name="subject"
                placeholder="Your subject"
                value={formData.subject}
                onChange={handleChange}
              />
              <input
                type="text"
                name="contact"
                placeholder="+91 1234 5678 90"
                value={formData.contact}
                onChange={handleChange}
              />
            </div>
            <textarea
              name="message"
              placeholder="Enter your message..."
              value={formData.message}
              onChange={handleChange}
              rows="5"
            ></textarea>
            <button type="submit">Send message</button>
          </form>
        </div>

        {/* Right Side - Info */}
        <div className="contact-right">
          <div className="info-box">
            <FaPhoneAlt className="icon" />
            <div>
              <p className="info-title">+91 9113491882</p>
              <p className="info-sub">9:00am to 8:00pm</p>
            </div>
          </div>
          <div className="info-box">
            <FaEnvelope className="icon" />
            <div>
              <p className="info-title">aniket22sept98@gmail.com</p>
              <p className="info-sub">Monday to Saturday</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
