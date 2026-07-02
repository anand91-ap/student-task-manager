import { useContext } from "react";
import { Link } from "react-router-dom";
import { FiCheckSquare, FiLogOut } from "react-icons/fi";
import { AuthContext } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-ink text-white px-4 md:px-10 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl">
        <FiCheckSquare className="text-teal-light" />
        StudyTrack
      </Link>

      {user && (
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-sm text-gray-300">Hi, {user.name.split(" ")[0]}</span>
          <button
            onClick={logout}
            className="flex items-center gap-1 text-sm bg-white/10 hover:bg-white/20 transition px-3 py-1.5 rounded"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
