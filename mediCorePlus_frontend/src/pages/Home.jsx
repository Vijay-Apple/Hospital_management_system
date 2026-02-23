import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="bg-gray-50 text-gray-800">

      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-gradient-to-r from-blue-800 to-indigo-900 text-white py-28 px-6 text-center overflow-hidden">

        {/* Glass Effect Overlay */}
        <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Next-Generation <br />
            Hospital Management Platform
          </h1>

          <p className="text-lg md:text-xl text-blue-200 mb-10">
            An intelligent, secure and scalable digital infrastructure
            built to modernize hospital operations — from appointment
            automation to real-time patient record management.
          </p>

          <div className="space-x-4">
            <Link
              to="/register"
              className="bg-white text-blue-800 px-8 py-3 rounded-xl font-semibold shadow-lg hover:scale-105 transition"
            >
              Launch Your Digital Hospital
            </Link>

            <Link
              to="/login"
              className="border border-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-800 transition"
            >
              Access Dashboard
            </Link>
          </div>

          {/* Enterprise Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-20">
            <div>
              <h2 className="text-3xl font-bold">2,500+</h2>
              <p className="text-blue-300">Active Patients</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold">350+</h2>
              <p className="text-blue-300">Verified Doctors</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold">18,000+</h2>
              <p className="text-blue-300">Appointments Managed</p>
            </div>
            <div>
              <h2 className="text-3xl font-bold">99.8%</h2>
              <p className="text-blue-300">System Uptime</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16">
          Enterprise-Grade Capabilities
        </h2>

        <div className="grid md:grid-cols-3 gap-12">

          <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300">
            <div className="text-5xl mb-6">📅</div>
            <h3 className="text-2xl font-semibold mb-4">
              Intelligent Appointment Engine
            </h3>
            <p className="text-gray-600 leading-relaxed">
              AI-optimized scheduling system that eliminates
              double bookings, reduces wait times, and improves
              patient flow efficiency.
            </p>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300">
            <div className="text-5xl mb-6">💊</div>
            <h3 className="text-2xl font-semibold mb-4">
              Secure Digital Records
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Encrypted cloud-based prescription and patient
              record management ensuring privacy,
              compliance and accessibility.
            </p>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300">
            <div className="text-5xl mb-6">💳</div>
            <h3 className="text-2xl font-semibold mb-4">
              Automated Revenue System
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Smart billing workflows with integrated
              secure payment gateway and real-time
              financial analytics dashboard.
            </p>
          </div>

        </div>
      </section>

      {/* ================= ROLE SECTION ================= */}
      <section className="bg-gray-100 py-24 px-6">
        <h2 className="text-4xl font-bold text-center mb-16">
          Designed for Every Stakeholder
        </h2>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-xl transition text-center">
            <h3 className="text-2xl font-bold text-blue-700 mb-6">
              👨‍⚕️ Doctors
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Access structured patient histories,
              manage consultations seamlessly,
              and maintain digital prescriptions effortlessly.
            </p>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-xl transition text-center">
            <h3 className="text-2xl font-bold text-blue-700 mb-6">
              🧑‍🤝‍🧑 Patients
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Book appointments instantly, access
              secure medical records, and manage
              healthcare payments with confidence.
            </p>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-md hover:shadow-xl transition text-center">
            <h3 className="text-2xl font-bold text-blue-700 mb-6">
              🛠 Administrators
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Gain complete operational visibility
              with advanced analytics, revenue tracking,
              and performance monitoring tools.
            </p>
          </div>

        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white text-center py-20 px-6">
        <h2 className="text-4xl font-bold mb-6">
          Digitize Your Healthcare Infrastructure Today
        </h2>
        <p className="text-blue-200 mb-10">
          Empower your hospital with scalable technology
          built for efficiency, security, and growth.
        </p>
        <Link
          to="/register"
          className="bg-white text-blue-800 px-10 py-4 rounded-xl font-semibold shadow-lg hover:scale-105 transition"
        >
          Get Started Now
        </Link>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-gray-400 text-center py-8">
        <p>© {new Date().getFullYear()} MediCore+. All rights reserved.</p>
        <p className="text-sm mt-2">
          Secure • Scalable • Enterprise-Ready
        </p>
      </footer>

    </div>
  );
}

export default Home;
