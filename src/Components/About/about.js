import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import HCL from "./hcl1.png";
import CG from "./Capgemini.png";
import IBM from "./ibm-logo-1956.png";

export function About() {
  useEffect(() => {
    AOS.init({ offset: 150, duration: 800, easing: "ease-in-out", delay: 100 });
  }, []);

  const experiences = [
    { company: "IBM", logo: IBM, years: "2016–2019" },
    { company: "HCL", logo: HCL, years: "2019–2021 | 2025–Present" },
    { company: "Capgemini", logo: CG, years: "2021–2025" },
  ];

  return (
    <section className="aboutwhole" id="about">
      <div className="aboutcontainer container">
        <h1 data-aos="fade-up" className="Header text-center">About Me</h1>

        <p className="aboutcontent" data-aos="fade-up">
          With a strong foundation in <span className="skill1">Service Management</span> and over 9 years of industry experience, 
          I’ve recently pivoted to prioritize <span className="skill1">Full Stack Development</span> as a core competency. 
          I specialize in building end-to-end web solutions that seamlessly integrate responsive front-end interfaces with robust back-end logic, 
          enhancing both user experience and system performance.
          <br /><br />
          My background in <span className="skill1">ITIL 4</span> and <span className="skill1">ServiceNow consulting</span> 
          gives me a unique edge in designing scalable, process-driven applications aligned with business goals. 
          I’ve consistently improved efficiency and user satisfaction through automation, and now apply that same mindset to modern web platforms.
          <br /><br />
          This fusion of full stack expertise with strategic IT service knowledge allows me to deliver holistic, future-ready digital solutions.
        </p>

        <div className="compcards row justify-content-center" data-aos="fade-up">
          {experiences.map((exp, idx) => (
            <article key={idx} className="col-md-4 col-sm-6 mb-4">
              <div className="card h-100 shadow-lg border-0 hover-card">
                <img src={exp.logo} className="card-img-top compimgs img-fluid" alt={`${exp.company} logo`} />
                <div className="card-body text-center">
                  <h5 className="card-title">{exp.company}</h5>
                  <p className="card-text cardtext"><small>{exp.years}</small></p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}