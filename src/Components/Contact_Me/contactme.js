import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHammer } from "@fortawesome/free-solid-svg-icons";

export function Contact() {
  useEffect(() => {
    AOS.init({ offset: 200, duration: 600, easing: "ease-in-sine", delay: 100 });
  }, []);

  return (
    <section className="IceBreaker" id="contactme">
      <div className="container">
        <h1 className="Header text-center" data-aos="fade-up">Let's Break the Ice!</h1>
        
        <div className="Icebreakercontent">
          <h2 className="Header2 text-center" data-aos="fade-up">
            Here's the hammer! <FontAwesomeIcon icon={faHammer} />
          </h2>

          <form className="form1" data-aos="fade-up">
            <div className="mb-3">
              <label htmlFor="email" className="form-label label1">Email address</label>
              <input
                type="email"
                className="form-control inputfield"
                id="email"
                placeholder="We'll never share your email with anyone else."
                required
                aria-label="Email address"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="phone" className="form-label label1">Phone Number</label>
              <input
                type="tel"
                className="form-control inputfield"
                id="phone"
                placeholder="Enter your phone number"
                required
                aria-label="Phone number"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label label1">Message</label>
              <textarea
                className="form-control inputfield"
                id="message"
                rows="4"
                placeholder="Write your message here..."
                aria-label="Message"
              ></textarea>
            </div>

            <button type="submit" className="submitbutton btn btn-primary">Submit</button>
          </form>
        </div>
      </div>

      <footer className="Footer text-center mt-4">
        <small>&copy; {new Date().getFullYear()} Veena Krishnaprasad. All rights reserved.</small>
      </footer>
    </section>
  );
}