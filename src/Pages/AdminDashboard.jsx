
import { useEffect, useState } from "react";
import { Users, ClipboardList, CheckCircle, RefreshCw } from "lucide-react";
import Navbar from "../components/Navbar";
import api from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [stats, setStats] = useState({});
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      const [statsRes, providersRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/admin/providers"),
      ]);

      setStats(statsRes.data.stats || statsRes.data);
      setProviders(
        Array.isArray(providersRes.data)
          ? providersRes.data
          : providersRes.data.providers || []
      );
    } catch (error) {
      alert(error.response?.data?.message || "Dashboard data could not load.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const verifyProvider = async (id, status) => {
    try {
      await api.patch(`/admin/providers/${id}/verify`, { status });
      await loadDashboard();
    } catch (error) {
      alert(error.response?.data?.message || "Provider update failed.");
    }
  };

  return (
    <>
      <Navbar />
      <main className="admin-page">
        <div className="admin-container">
          <div className="admin-heading">
            <div>
              <span>ADMIN PANEL</span>
              <h1>Dashboard Overview</h1>
              <p>Manage providers and monitor platform activity.</p>
            </div>
            <button onClick={loadDashboard}><RefreshCw size={17} /> Refresh</button>
          </div>

          <div className="admin-stats">
            <div><Users /><h2>{stats.totalUsers ?? 0}</h2><p>Total Users</p></div>
            <div><ClipboardList /><h2>{stats.totalBookings ?? 0}</h2><p>Total Bookings</p></div>
            <div><CheckCircle /><h2>{stats.completedBookings ?? 0}</h2><p>Completed Jobs</p></div>
          </div>

          <h2 className="admin-section-title">Provider Applications</h2>

          {loading ? (
            <p>Loading dashboard...</p>
          ) : providers.length === 0 ? (
            <p className="admin-empty">No provider applications found.</p>
          ) : (
            <div className="admin-provider-list">
              {providers.map((provider) => (
                <div className="admin-provider-card" key={provider._id}>
                  <div>
                    <h3>{provider.user?.name || provider.name || "Provider"}</h3>
                    <p>{provider.user?.email || provider.email}</p>
                    <span>{provider.status || "Pending"}</span>
                  </div>

                  <div className="admin-provider-actions">
                    <button onClick={() => verifyProvider(provider._id, "verified")}>
                      Verify
                    </button>
                    <button className="reject-btn" onClick={() => verifyProvider(provider._id, "rejected")}>
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

export default AdminDashboard;
