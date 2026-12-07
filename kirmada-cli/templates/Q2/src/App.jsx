import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

function Home() {
  return (
    <div>
      <h2>Home Page</h2>
      <p>
        Welcome! This page uses reusable Header, Navbar, and Footer functional
        components.
      </p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>About Page</h2>
      <p>
        Navigation between Home and About is handled using React Router DOM.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="layout">
        <Header
          title="University Student Portal"
          subtitle="Q2: Reusable Functional Components Demo"
        />

        <Navbar />

        <main className="site-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        <Footer text="© 2026 Department of Computer Science. All rights reserved." />
      </div>
    </BrowserRouter>
  );
}

export default App;
