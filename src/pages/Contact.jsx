import React from 'react'

function Contact() {
  return (
    <>
    <style>
      {`
        .contact-container {
  padding: 40px;
  font-family: Arial, sans-serif;
  text-align: center;
}

.contact-intro {
  font-size: 18px;
  color: #555;
  margin-bottom: 30px;
}

/* Contact Form Styling */
.contact-form {
  max-width: 400px;
  margin: 0 auto;
  text-align: left;
}

.input-field,
.textarea-field {
  width: 100%;
  padding: 12px;
  margin-bottom: 15px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.textarea-field  {
  height: 100px;
}

/* Submit Button */
.submit-btn {
  width: 100%;
  padding: 12px;
  background-color: #007bff;
  color: white;
  border: none;
  font-size: 16px;
  border-radius: 4px;
  cursor: pointer;
}

.submit-btn:hover {
  background-color: #0056b3;
}
      `}
    </style>
    <div className="contact-container">
      <h1>Contact Us</h1>

      <p className="contact-intro">
        Feel free to reach out to us for any questions or feedback.
      </p>

      <form className="contact-form">
        <input
          type="text"
          placeholder="Your Name"
          className="input-field"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="input-field"
        />

        <textarea
          placeholder="Your Message"
          className="textarea-field"
        ></textarea>

        <button type="submit" className="submit-btn">
          Send Message
        </button>
      </form>
    </div>
    
    </>
  )
}

export default Contact