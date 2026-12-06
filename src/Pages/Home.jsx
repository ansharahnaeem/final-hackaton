
import { Link } from "react-router-dom";
import {
  ArrowRight, ShieldCheck, Clock, Star,
  Wrench, Sparkles, Zap, Truck
} from "lucide-react";
import Navbar from "../Components/Navbar";
import "./Home.css";

const services = [
  { icon: <Wrench />, name: "Home Repairs", desc: "Reliable repair experts", color: "blue" },
  { icon: <Sparkles />, name: "Cleaning", desc: "A fresh and clean space", color: "green" },
  { icon: <Zap />, name: "Electrician", desc: "Safe electrical solutions", color: "orange" },
  { icon: <Truck />, name: "Moving", desc: "Easy and stress-free moving", color: "purple" }
];

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={15} /> YOUR EVERYDAY SERVICE PARTNER
            </div>

            <h1>
              Everyday help,
              <span> just one click away.</span>
            </h1>

            <p>
              Find trusted professionals for your everyday needs.
              Book services, track progress and enjoy peace of mind.
            </p>

            <div className="hero-actions">
              <Link to="/services" className="primary-btn">
                Explore Services <ArrowRight size={18} />
              </Link>
              <Link to="/register" className="secondary-btn">
                Join Sahulat
              </Link>
            </div>

            <div className="hero-trust">
              <span><ShieldCheck size={17} /> Verified professionals</span>
              <span><Clock size={17} /> Easy booking</span>
              <span><Star size={17} /> Trusted service</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <span className="online-dot"></span>
                Available services
              </div>

              <div className="visual-main">
                <div className="visual-icon"><Wrench size={30} /></div>
                <div>
                  <h3>Home Services</h3>
                  <p>Professional help, whenever you need it.</p>
                </div>
              </div>

              <div className="visual-bottom">
                <div className="avatar-stack">
                  <span>👨‍🔧</span><span>👩‍🔧</span><span>👨‍💼</span>
                </div>
                <div>
                  <strong>Trusted professionals</strong>
                  <p>Ready to help you</p>
                </div>
              </div>
            </div>
            <div className="floating-note">✦ Simple. Safe. Sahulat.</div>
          </div>
        </section>

        <section className="services-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">WHAT WE OFFER</span>
              <h2>Services for every need</h2>
              <p>Everything you need, all in one place.</p>
            </div>
            <Link to="/services" className="view-all">
              View all <ArrowRight size={16} />
            </Link>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <div className="service-card" key={service.name}>
                <div className={`service-icon ${service.color}`}>
                  {service.icon}
                </div>
                <h3>{service.name}</h3>
                <p>{service.desc}</p>
                <Link to="/services">Explore <ArrowRight size={15} /></Link>
              </div>
            ))}
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <span className="eyebrow">HOW IT WORKS</span>
          <h2>Getting help is simple</h2>
          <div className="steps">
            <div><span>01</span><h3>Choose a service</h3><p>Find what you need.</p></div>
            <div><span>02</span><h3>Book a professional</h3><p>Share your requirements.</p></div>
            <div><span>03</span><h3>Track your booking</h3><p>Stay updated until completion.</p></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <Link to="/" className="logo">sahulat<span>.</span></Link>
        <p>Making everyday life easier, one service at a time.</p>
        <small>© 2026 Sahulat. All rights reserved.</small>
      </footer>
    </>
  );
}

export default Home;
