import { useLocation } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { useEffect } from "react";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <div className="flex min-h-screen flex-col bg-[#1a1a1a] text-slate-100">
      <ScrollToTop />
      <NavBar />
      <main className="flex-1">
        <AppRoutes />
        <Footer />
      </main>
    </div>
  );
};

export default App;
