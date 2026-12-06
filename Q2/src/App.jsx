import { useState } from "react";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const navLinks = ["Home", "Courses", "About", "Contact"];
  const [activeSection, setActiveSection] = useState("Home");

  const sectionDetails = {
    Home: "This page is built using reusable Header, Navbar, and Footer functional components.",
    Courses: "Available courses: Full-Stack Development, Database Systems, and Cloud Computing.",
    About: "Each UI section is encapsulated in its own reusable React functional component.",
    Contact: "Email: department@university.edu | Office: Block A, Room 204.",
  };

  return (
    <div className="layout">
      <Header
        title="University Student Portal"
        subtitle="Q2: Reusable Functional Components Demo"
      />

      <Navbar
        links={navLinks}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <main className="site-content">
        <h2>{activeSection}</h2>
        <p>{sectionDetails[activeSection]}</p>
      </main>

      <Footer text="© 2026 Department of Computer Science. All rights reserved." />
    </div>
  );
}

export default App;
