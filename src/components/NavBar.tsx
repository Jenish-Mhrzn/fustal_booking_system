import { Link } from "react-router-dom";
import Button from "./Button";
import logo from "../assets/logo.png";

const NavBar = () => {
  return (
    <nav className="flex  flex-row items-center justify-between sm:px-10 lg:px-15 py-4 border-b border-neutral-400 bg-white">
      <Link to="/" className="flex flex-row items-center gap-2">
        <img src={logo} alt="LeafLedger logo" />
        {/* <h1 className="font-semibold">LeafLedger</h1> */}
      </Link>
      <ul className="flex flex-row gap-8 text-neutral-700 ">
        <li>
          <a href="#home" className="cursor-pointer hover:text-green-800">
            Home
          </a>
        </li>
        <li>
          <a href="#pricing" className="cursor-pointer hover:text-green-800">
            Pricing
          </a>
        </li>
        <li>
          <a href="#about" className="cursor-pointer hover:text-green-800">
            About
          </a>
        </li>
        <li>
          <a href="#gallery" className="cursor-pointer hover:text-green-800">
            Gallery
          </a>
        </li>
      </ul>
      <div className="flex flex-row gap-6">
        <Link to={"/login"}>
          <Button variant="primary" text="Log in" />
        </Link>

        <Link to={"/dashboard"}>
          <Button variant="secondary" text="Open dashboard" />
        </Link>
      </div>
    </nav>
  );
};

export default NavBar;
