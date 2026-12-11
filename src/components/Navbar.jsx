import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  isActive ? "text-blue-500" : "text-black hover:text-blue-500";

const Navbar = () => {
  return (
    <header className="header">
      <NavLink
        to="/"
        aria-label="Home"
        className="w-10 h-10 rounded-lg bg-white items-center justify-center flex font-bold shadow-md"
      >
        <p className="blue-gradient_text">A N</p>
      </NavLink>
      <nav className="flex items-center text-lg gap-5 sm:gap-7 font-medium">
        <NavLink to="/about" className={linkClass}>
          About
        </NavLink>
        <NavLink to="/projects" className={linkClass}>
          Projects
        </NavLink>
        <NavLink
          to="/contact"
          className="btn !w-auto !px-4 !py-1.5"
        >
          Contact
        </NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
