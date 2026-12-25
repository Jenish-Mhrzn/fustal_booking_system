import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";

const PublicLayout = () => {
  return (
    <>
      <NavBar />
      <main className="flex-1">
        <Outlet />
      </main>
    </>
  );
};

export default PublicLayout;