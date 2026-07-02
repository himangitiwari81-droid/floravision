import logo from "../assets/images/floravision.png";
import { Search, ShoppingCart, User, Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-[#132315] text-white">
      <div className="max-w-7xl mx-auto flex items-start justify-between px-8 py-5">

        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="FloraVision"
            className="w-48 object-contain"
          />
        </div>

        {/* Navigation */}
        <ul className="hidden md:flex items-center gap-10 text-lg font-medium">
          <li className="hover:text-green-400 cursor-pointer transition">
            Home
          </li>
          <li className="hover:text-green-400 cursor-pointer transition">
            Product Type
          </li>
          <li className="hover:text-green-400 cursor-pointer transition">
            More
          </li>
          <li className="hover:text-green-400 cursor-pointer transition">
            Contact
          </li>
        </ul>

        {/* Icons */}
        <div className="flex items-center gap-5">
          <Search size={24} className="cursor-pointer" />
          <ShoppingCart size={24} className="cursor-pointer" />
          <User size={24} className="cursor-pointer" />
          <Menu size={24} className="cursor-pointer md:hidden" />
        </div>

      </div>
    </nav>
  );
}

export default Navbar;