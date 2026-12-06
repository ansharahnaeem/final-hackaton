
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CalendarDays, MapPin, FileText } from "lucide-react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "./Booking.css";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    date: "",
    area: "",
    address: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await api.post("/bookings", {
        serviceId: id,
        date: form.date,
        area: form.area,
        address: form.address,
        notes: form.notes,
      });

      alert("Booking request submitted successfully!");
      navigate("/my-bookings");
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="booking-page">
        <div className="booking-container">
          <span className="booking-tag">BOOK A SERVICE</span>
          <h1>Request your service</h1>
          <p>Fill in your details and submit your booking request.</p>

          <form className="booking-form" onSubmit={handleSubmit}>
            <label>
              <CalendarDays size={17} /> Preferred Date
            </label>
            <input
              type="date"
              name="date"
              min={new Date().toISOString().split("T")[0]}
              value={form.date}
              onChange={handleChange}
              required
            />

            <label>
              <MapPin size={17} /> Your Area
            </label>
            <input
              type="text"
              name="area"
              placeholder="Enter your area"
              value={form.area}
              onChange={handleChange}
              required
            />

            <label>Complete Address</label>
            <input
              type="text"
              name="address"
              placeholder="Enter your complete address"
              value={form.address}
              onChange={handleChange}
              required
            />

            <label>
              <FileText size={17} /> Additional Notes
            </label>
            <textarea
              name="notes"
              placeholder="Any special instructions?"
              value={form.notes}
              onChange={handleChange}
              rows="4"
            />

            {error && <p className="booking-error">{error}</p>}

            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Confirm Booking"}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}

export default Booking;
