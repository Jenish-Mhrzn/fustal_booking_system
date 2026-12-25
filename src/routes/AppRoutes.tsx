import { Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Pricing from "../pages/Pricing";
import Layout from "../components/admin_dashboard_components/AdminLayout";
import Bookings from "../pages/admin_pages/Bookings";
import Accounts from "../pages/admin_pages/Accounts";
import BlockSlots from "../pages/admin_pages/BlockSlots";
import Gallery from "../pages/admin_pages/Gallery";
import Contact_list from "../pages/admin_pages/Contact_list";
import Subscription from "../pages/admin_pages/Subscription";
import Profile from "../pages/admin_pages/Profile";
import PublicLayout from "../layouts/PublicLayouts";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/login" element={<Login />} />
      </Route>

      {/* admin dashboard routes */}
      <Route path="/admin_dashboard" element={<Layout />}>
        <Route index element={<Bookings />} />
        <Route path="accounts" element={<Accounts />} />
        <Route path="blockslots" element={<BlockSlots />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact_list" element={<Contact_list />} />
        <Route path="subscription" element={<Subscription />} />
        <Route path="Profile" element={<Profile />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
