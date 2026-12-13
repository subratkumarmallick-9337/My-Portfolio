import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    setLoading(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        "service_z73cs45",
        "template_m0yq7he",
        form,
        "9hcYhdvN45hgAit3S"
      );

      setStatus("Message sent successfully!");
      form.reset();
    } catch (error) {
      setStatus("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="portfolio-contact-form" onSubmit={sendEmail}>
      <h2>Get in Touch</h2>

      <label htmlFor="name">Your Name</label>
      <input
        id="name"
        type="text"
        name="name"
        placeholder="Enter your name"
        required
      />

      <label htmlFor="email">Your Email</label>
      <input
        id="email"
        type="email"
        name="email"
        placeholder="Enter your email"
        required
      />

      <label htmlFor="message">Your Message</label>
      <textarea
        id="message"
        name="message"
        rows="6"
        placeholder="Let's discuss an opportunity..."
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Sending..." : "Send Message"}
      </button>

      <p role="status">{status}</p>
    </form>
  );
}