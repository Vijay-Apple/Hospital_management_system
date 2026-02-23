function BookAppointment() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Book Appointment</h1>

      <div className="bg-white p-8 rounded-2xl shadow max-w-xl">
        <form>
          <input
            type="text"
            placeholder="Doctor Name"
            className="w-full mb-4 p-3 border rounded-lg"
          />

          <input
            type="date"
            className="w-full mb-4 p-3 border rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointment;
