function Contact() {
  return (
    <div className="page contact-page">
      <div className="contact-card">

        <div className="contact-header">
          <h1>Contact Authorities</h1>
          <p>
            Reach out to the Smart City Road Authority for support,
            queries, or follow-ups related to road damage reports.
          </p>
        </div>

        <div className="contact-content">

          {/* LEFT INFO */}
          <div className="contact-info">
            <h3>Official Contact</h3>
            <p><b>Email:</b> roadsupport@gov.in</p>
            <p><b>Phone:</b> +91-98765-43210</p>
            <p><b>Authority:</b> Smart City Road Authority</p>
          </div>

          {/* RIGHT FORM */}
          <form className="contact-form">
            <div className="form-group">
              <label>Your Name</label>
              <input type="text" placeholder="Enter your name" />
            </div>

            <div className="form-group">
              <label>Your Email</label>
              <input type="email" placeholder="Enter your email" />
            </div>

            <div className="form-group">
              <label>Your Message</label>
              <textarea placeholder="Write your message"></textarea>
            </div>

            <button className="lux-btn primary submit-btn">
              Send Message
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default Contact;
