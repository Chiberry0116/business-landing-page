
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">ChiBerry</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>Grow Your Business with Modern Digital Solutions</h1>
          <p>
            We help businesses build powerful websites, increase visibility,
            and drive more sales.
          </p>
          <button>Get Started</button>
        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">
        <h2>Why Choose Us</h2>
        <div className="feature-grid">
          <div className="card">
            <h3>Fast Delivery</h3>
            <p>Professional solutions delivered on time.</p>
          </div>
          <div className="card">
            <h3>Modern Design</h3>
            <p>Beautiful and responsive user interfaces.</p>
          </div>
          <div className="card">
            <h3>24/7 Support</h3>
            <p>Dedicated customer support whenever needed.</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services" id="services">
        <h2>Our Services</h2>
        <div className="service-grid">
          <div className="card">
            <h3>Web Development</h3>
            <p>Custom websites built for performance and growth.</p>
          </div>
          <div className="card">
            <h3>UI/UX Design</h3>
            <p>Modern interfaces that improve user experience.</p>
          </div>
          <div className="card">
            <h3>Digital Marketing</h3>
            <p>Reach more customers through targeted campaigns.</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Clients Say</h2>
        <div className="testimonial-card">
          <p>
            "ChiBerry transformed our online presence and increased our sales
            significantly."
          </p>
          <h4>- Michael Johnson</h4>
        </div>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <h2>Let's Work Together</h2>
        <p>Ready to grow your business? Contact us today.</p>
        <button>Contact Us</button>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 ChiBerry. All Rights Reserved.</p>
      </footer>
    </div>
  );
}


export default App
