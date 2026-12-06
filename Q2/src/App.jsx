import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="layout">
      <Header
        title="University Student Portal"
        subtitle="Q2: Reusable Functional Components Demo"
      />

      <Navbar />

      <main className="site-content">
        <section id="home">
          <h2>Home</h2>
          <p>
            This page is built using reusable Header, Navbar, and Footer
            functional components.
          </p>
        </section>

        <section id="courses">
          <h2>Courses</h2>
          <p>
            Available courses: Full-Stack Development, Database Systems, and
            Cloud Computing.
          </p>
        </section>

        <section id="about">
          <h2>About</h2>
          <p>
            Each UI section is built as its own reusable React functional
            component.
          </p>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>Email: department@university.edu | Office: Block A, Room 204.</p>
        </section>
      </main>

      <Footer text="© 2026 Department of Computer Science. All rights reserved." />
    </div>
  );
}

export default App;
