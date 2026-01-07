import React from "react";
import mypic from "./My Pic.png";

export function Home() {
  return (
    <section className="Homecontainer" id="home">
      <div className="Intro container text-center">
        <div className="row align-items-center">
          <header className="col-md-6 col-12 mb-4">
            <p className="introduction">
              Hi, my name is <br />
              <span className="myname">Veena Krishnaprasad</span> <br />
              Full-Stack Developer based in India
            </p>
            <a href="#contactme">
              <button className="getintouch btn btn-primary">Get in Touch</button>
            </a>
          </header>

          <div className="col-md-6 col-12">
            <img 
              src={mypic} 
              alt="Portrait of Veena Krishnaprasad" 
              className="mypic img-fluid rounded shadow-lg" 
              loading="lazy" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}