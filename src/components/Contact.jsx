
import { Mail, MapPin, Send } from "lucide-react";

function Contact() {
  function handleSubmit(e) {
    e.preventDefault();

    const data = new FormData(e.target);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");

    const subject = encodeURIComponent("Portfolio Contact from " + name);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href =
      `mailto:your-email@example.com?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="section-heading">
        <p>LET'S CONNECT</p>
        <h2>Contact <span>Me</span></h2>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h3>Let's Talk!</h3>
          <p>
            Have a project idea or an opportunity?
            Feel free to contact me. I would love to connect!
          </p>

          <div className="contact-detail">
            <Mail />
            <span>your-email@example.com</span>
          </div>

          <div className="contact-detail">
            <MapPin />
            <span>Bhiwandi, Maharashtra, India</span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input name="name" type="text" placeholder="Your Name" required />
          <input name="email" type="email" placeholder="Your Email" required />
          <textarea name="message" placeholder="Your Message"
            rows="5" required></textarea>
          <button type="submit">
            Send Message <Send size={17} />
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
