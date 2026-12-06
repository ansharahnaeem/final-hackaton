
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Wrench, Sparkles, Zap, Truck, Paintbrush, Settings } from "lucide-react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "./Services.css";

const serviceIcons = [Wrench, Sparkles, Zap, Truck, Paintbrush, Settings];

function Services() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data } = await api.get("/services");
        setServices(Array.isArray(data) ? data : data.services || []);
      } catch (error) {
        console.error("Services fetch error:", error);
        setServices([]);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const filteredServices = services.filter((service) =>
    `${service.name || ""} ${service.category || ""} ${service.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main className="services-page">
        <section className="services-hero">
          <span className="services-tag">SAHULAT SERVICES</span>
          <h1>Find the right help for your home</h1>
          <p>Explore trusted services and make your everyday tasks easier.</p>

          <div className="services-search">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </section>

        <section className="services-content">
          <div className="services-heading">
            <div>
              <h2>Available Services</h2>
              <p>Choose a service that matches your needs.</p>
            </div>
            <span>{filteredServices.length} services</span>
          </div>

          {loading ? (
            <p className="services-message">Loading services...</p>
          ) : filteredServices.length === 0 ? (
            <p className="services-message">
              No services found. Please try another search.
            </p>
          ) : (
            <div className="services-grid">
              {filteredServices.map((service, index) => {
                const Icon = serviceIcons[index % serviceIcons.length];

                return (
                  <article className="service-card" key={service._id || index}>
                    <div className="service-icon">
                      <Icon size={25} />
                    </div>

                    <h3>{service.name || service.title}</h3>
                    <p>{service.description || "Professional service for your everyday needs."}</p>

                    <div className="service-card-bottom">
                      <span>
                        {service.category || "General"}
                      </span>
                      <Link to={`/booking/${service._id}`}>
                        Book Service →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default Services;
