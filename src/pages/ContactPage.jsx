
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

    setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);

    setForm({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <main className="container content-page">
      <p className="subtitle">GET IN TOUCH</p>
      <h1>Contact Us</h1>

      <p>
        Have a question or suggestion? Send us a message.
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Full Name</label>

        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter your name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email Address</label>

        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message</label>

        <textarea
          id="message"
          name="message"
          placeholder="Write your message..."
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit">Send Message</button>

        {submitted && (
          <p className="success" role="status">
            Thank you! Your message has been submitted.
          </p>
        )}
      </form>
    </main>
  );
}
