function AdminDashboard() {
  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>

      <div className="dashboard-cards">
        <div className="dash-card">
          Total Users
        </div>

        <div className="dash-card">
          Total Properties
        </div>

        <div className="dash-card">
          Total Bookings
        </div>

        <div className="dash-card">
          Total Revenue
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;