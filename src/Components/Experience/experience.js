import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCss3, faHtml5, faJs, faNodeJs, faReact } from "@fortawesome/free-brands-svg-icons";
import { faDatabase } from "@fortawesome/free-solid-svg-icons";

export function Experience() {
  const [activeSkill, setActiveSkill] = useState("fullstack");

  useEffect(() => {
    AOS.init({ offset: 200, duration: 600, easing: "ease-in-sine", delay: 100 });
  }, []);

  const skills = [
    { id: "fullstack", icon: "💻", label: "Full Stack Development" },
    { id: "servicemgmt", icon: "⚙️", label: "Service Management" },
    { id: "servicenow", icon: "🛠️", label: "ServiceNow Consulting" },
    { id: "itil", icon: "📘", label: "ITIL Expertise" },
  ];

  const skillDetails = {
    fullstack: (
      <article className="desc active">
        <h2>Full Stack Development</h2>
        <p>I specialize in building responsive, scalable web applications using:</p>
        <ul>
          <li>HTML5 <FontAwesomeIcon icon={faHtml5} /></li>
          <li>CSS <FontAwesomeIcon icon={faCss3} /></li>
          <li>JavaScript <FontAwesomeIcon icon={faJs} /></li>
          <li>NodeJs <FontAwesomeIcon icon={faNodeJs} /></li>
          <li>React Js <FontAwesomeIcon icon={faReact} /></li>
          <li>SQL <FontAwesomeIcon icon={faDatabase} /></li>
        </ul>
        <p>My focus is on delivering seamless user experiences and robust backend logic.</p>
      </article>
    ),
    servicemgmt: (
      <article className="desc active">
        <h2>Service Management</h2>
        <p>With 9 years of experience, I've led ITIL-based service delivery, process optimization, and strategic planning.</p>
        <ul>
          <li>ITIL 4 Foundation</li>
          <li>ITIL 4 Strategist</li>
          <li>IT Service Management</li>
          <li>Cross Functional Services</li>
        </ul>
      </article>
    ),
    servicenow: (
      <article className="desc active">
        <h2>ServiceNow Consulting</h2>
        <p>As a certified ServiceNow Functional Consultant, I've delivered business-aligned solutions bridging client needs with execution.</p>
        <ul>
          <li>Certified System Administrator</li>
          <li>Certified Implementation Specialist - CSM</li>
          <li>Certified Implementation Specialist - HAM</li>
        </ul>
      </article>
    ),
    itil: (
      <article className="desc active">
        <h2>ITIL Expertise</h2>
        <p>Hands-on experience with 34 ITIL practices including Incident, Change, SLA, and Service Portal Management.</p>
        <p>Excellent understanding of ITIL transition and implementation.</p>
      </article>
    ),
  };

  return (
    <section className="experiencecontainer" id="experience">
      <h1 className="Header1 text-center" data-aos="fade-up">Skills</h1>
      <div className="experience-wrapper container" data-aos="fade-up">
        <div className="row">
          {/* Skill List */}
          <div className="col-lg-4 col-md-5 col-12 mb-4">
            <div className="skill-list">
              {skills.map(skill => (
                <button
                  key={skill.id}
                  className={`skill-item ${activeSkill === skill.id ? "active" : ""}`}
                  onClick={() => setActiveSkill(skill.id)}
                  aria-pressed={activeSkill === skill.id}
                >
                  <span className="icon">{skill.icon}</span> {skill.label}
                </button>
              ))}
            </div>
          </div>

          {/* Skill Description */}
          <div className="col-lg-8 col-md-7 col-12">
            <div className="skilldescription">
              {skillDetails[activeSkill]}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}