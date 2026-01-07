import './App.css';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';

import { Menu } from './Components/Navbar/navbar.js';
import { Home } from './Components/Home/home';
import { About } from './Components/About/about.js';
import { Experience } from './Components/Experience/experience.js';
import { Contact } from './Components/Contact_Me/contactme.js';
import Aos from 'aos';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    Aos.init({ offset: 150, duration: 800, easing: "ease-in-out", delay: 100 });
  }, []);

  return (
   <BrowserRouter>
  <>
    <Menu />
    <Home />
    <About />
    <Experience />
    <Contact />
  </>
</BrowserRouter>
  );
}

export default App;