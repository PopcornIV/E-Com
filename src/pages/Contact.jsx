import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <h2>Contact Us</h2>
        <p style={{ marginBottom: "1.5rem" }}>
          Have a question or feedback? We’d love to hear from you.
        </p>

        {/* Contact Form */}
        <form className="contact-form">
          <div className="form-group">
            <input type="text" placeholder="Your Name" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Your Email" required />
          </div>
          <div className="form-group">
            <textarea rows="5" placeholder="Your Message" required></textarea>
          </div>
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>

        {/* Contact Info */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <ul>
            <li>📧 Email: support@auroracoffee.com</li>
            <li>📞 Phone: +61 123 456789</li>
            <li>📍 Address: Melborne, Australia</li>
          </ul>
          <div className="social-links">
            <a href="#"><FaFacebook size={22} /></a>
            <a href="#"><FaTwitter size={22} /></a>
            <a href="#"><FaInstagram size={22} /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
