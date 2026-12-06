
import { useEffect, useState } from "react";
import { CalendarDays, MapPin, ClipboardList } from "lucide-react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "./MyBookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get("/bookings/my-bookings");
        setBookings(Array.isArray(data) ? data : data.bookings || []);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load bookings.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const getStatusClass = (status) =>
    (status || "requested").toLowerCase().replaceAll(" ", "-");

  return (
    <>
      <Navbar />

      <main className="my-bookings-page">
        <div className="my-bookings-container">
          <span className="my-bookings-tag">YOUR ACTIVITY</span>
          <h1>My Bookings</h1>
          <p>Track and manage your service requests.</p>

          {loading ? (
            <p className="booking-message">Loading your bookings...</p>
          ) : error ? (
            <p className="booking-message booking-error">{error}</p>
          ) : bookings.length === 0 ? (
            <div className="empty-bookings">
              <ClipboardList size={42} />
              <h3>No bookings yet</h3>
              <p>Your service requests will appear here.</p>
            </div>
          ) : (
            <div className="my-bookings-list">
              {bookings.map((booking) => (
                <article className="my-booking-card" key={booking._id}>
                  <div className="my-booking-top">
                    <div>
                      <span className="booking-number">
                        {booking.trackingNumber || "Service Booking"}
                      </span>
                      <h3>{booking.serviceName || booking.service?.name || "Service"}</h3>
                    </div>

                    <span className={`booking-status ${getStatusClass(booking.status)}`}>
                      {booking.status || "Requested"}
                    </span>
                  </div>

                  <div className="my-booking-details">
                    <span><CalendarDays size={16} /> {booking.date ? new Date(booking.date).toLocaleDateString() : "Date not provided"}</span>
                    <span><MapPin size={16} /> {booking.area || "Area not provided"}</span>
                  </div>

                  {booking.address && <p className="booking-address">{booking.address}</p>}
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

export default MyBookings;
