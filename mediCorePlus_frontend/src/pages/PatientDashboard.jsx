import { Link } from "react-router-dom";

function PatientDashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-3xl font-bold mb-8">
        Patient Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <Link to="/book-appointment"
          className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">📅 Book Appointment</h2>
          <p className="text-gray-600">Schedule a new appointment with a doctor.</p>
        </Link>

        <Link to="/my-appointments"
          className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">🗂 My Appointments</h2>
          <p className="text-gray-600">View and track your appointments.</p>
        </Link>

        <Link to="/profile"
          className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">👤 Profile</h2>
          <p className="text-gray-600">Manage your personal details.</p>
        </Link>

      </div>
    </div>
  );
}

export default PatientDashboard;
