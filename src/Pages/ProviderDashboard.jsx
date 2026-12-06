
import { useEffect, useState } from "react";
import { CheckCircle, Clock, MapPin, RefreshCw } from "lucide-react";
import Navbar from "../Components/Navbar";
import api from "../Services/api";
import "./ProviderDashboard.css";

function ProviderDashboard() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      const { data } = await api.get("/bookings/provider-jobs")
      setBookings(Array.isArray(data) ? data : data.bookings || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/bookings/${id}/status`, { status });
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || "Could not update booking.");
    }
  };

  const acceptBooking = async (id) => {
    try {
      await api.patch(`/bookings/${id}/accept`);
      fetchBookings();
    } catch (err) {
      alert(err.response?.data?.message || "Could not accept booking.");
    }
  };

  return (
    <>
      <Navbar />

      <main className="provider-dashboard">
        <div className="provider-container">
          <div className="provider-heading">
            <div>
              <span>PROVIDER PANEL</span>
              <h1>Manage Your Jobs</h1>
              <p>View customer requests and update their progress.</p>
            </div>

            <button className="refresh-btn" onClick={fetchBookings}>
              <RefreshCw size={17} /> Refresh
            </button>
          </div>

          <div className="provider-stats">
            <div><Clock /><h2>{bookings.length}</h2><p>Total Requests</p></div>
            <div><CheckCircle /><h2>{bookings.filter(b => b.status === "Accepted").length}</h2><p>Accepted</p></div>
            <div><MapPin /><h2>{bookings.filter(b => b.status === "Completed").length}</h2><p>Completed</p></div>
          </div>

          <h2 className="requests-title">Customer Requests</h2>

          {loading ? (
            <p className="provider-message">Loading requests...</p>
          ) : error ? (
            <p className="provider-message provider-error">{error}</p>
          ) : bookings.length === 0 ? (
            <p className="provider-message">No booking requests available.</p>
          ) : (
            <div className="provider-bookings">
              {bookings.map((booking) => (
                <article className="provider-booking-card" key={booking._id}>
                  <div className="provider-booking-info">
                    <span className="provider-tracking">
                      {booking.trackingNumber || "Booking Request"}
                    </span>
                    <h3>{booking.serviceName || booking.service?.name || "Service"}</h3>
                    <p><MapPin size={15} /> {booking.area || booking.address || "Location not provided"}</p>
                    <span className="provider-status">{booking.status}</span>
                  </div>

                  <div className="provider-actions">
                    {booking.status === "Requested" && (
                      <button onClick={() => acceptBooking(booking._id)}>
                        Accept Request
                      </button>
                    )}

                    {booking.status === "Accepted" && (
                      <button onClick={() => updateStatus(booking._id, "On the way")}>
                        Start Travel
                      </button>
                    )}

                    {booking.status === "On the way" && (
                      <button onClick={() => updateStatus(booking._id, "In Progress")}>
                        Start Job
                      </button>
                    )}

                    {booking.status === "In Progress" && (
                      <button onClick={() => updateStatus(booking._id, "Completed")}>
                        Complete Job
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

export default ProviderDashboard;
