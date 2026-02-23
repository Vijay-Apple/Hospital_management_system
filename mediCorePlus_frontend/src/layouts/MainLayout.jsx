import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <div className="min-h-[90vh] bg-gray-100 p-6">
        {children}
      </div>
    </>
  );
}

export default MainLayout;
