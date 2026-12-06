import { useState } from "react";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="layout">
      <Header
        title="University Student Portal"
        subtitle="Q2: Reusable Functional Components Demo"
      />

      <Navbar setPage={setPage} />

      <main className="site-content">
        {page === "home" ? (
          <div>
            <h2>Home Page</h2>
            <p>
              Welcome! This page is built using reusable Header, Navbar, and
              Footer functional components.
            </p>
          </div>
        ) : (
          <div>
            <h2>About Page</h2>
            <p>
              Clicking Home or About in the Navbar switches the page content
              dynamically.
            </p>
          </div>
        )}
      </main>

      <Footer text="© 2026 Department of Computer Science. All rights reserved." />
    </div>
  );
}

export default App;
