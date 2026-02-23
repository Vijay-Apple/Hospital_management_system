function Profile() {
  const user = {
    name: "Vijay",
    email: "vijay@gmail.com",
    role: localStorage.getItem("role"),
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">My Profile</h1>

      <div className="bg-white p-8 rounded-2xl shadow max-w-lg">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Role:</strong> {user.role}</p>
      </div>
    </div>
  );
}

export default Profile;
