import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center bg-gray-900 text-white px-6 py-3 shadow-md">
      <div className="text-2xl font-bold text-blue-400">StockWatch</div>

      <div className="flex space-x-6">
        <Link to="/home" className="hover:text-blue-400">
          Home
        </Link>
        <Link to="/market" className="hover:text-blue-400">
          Market
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
