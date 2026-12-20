
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import AppRoutes from "../routes/AppRoutes.jsx";

const Layout = () => {
  return (
    <div>
      <Navbar />

      <main style={{ minHeight: "70vh" }}>
        <AppRoutes />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
