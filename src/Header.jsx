import { useState } from "react";
import build from "../src/assets/Build.png";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="flex px-6 md:px-20 py-4 items-center justify-between text-white bg-black w-full fixed z-50">
      {/* Logo */}
      <div>
        <img src={build} alt="Logo" className="w-28 md:w-32" />
      </div>

      {/* Nav Links (desktop) */}
      <div className="hidden md:flex justify-center space-x-10 cursor-pointer bg-gray-900/90 backdrop-blur-md px-6 py-2 rounded-xl">
        <a href="#home" className="text-md font-semibold hover:text-gray-300">Home</a>
        <a href="#properties" className="text-md font-semibold hover:text-gray-300">Properties</a>
        <a href="#agents" className="text-md font-semibold hover:text-gray-300">Agents</a>
        <a href="#contact" className="text-md font-semibold hover:text-gray-300">Pages</a>
      </div>

      {/* Contact Button (desktop) */}
      <div className="hidden md:block">
        <button  className="md:w-34 text-md font-bold bg-white text-green-700 px-6 py-2 rounded-lg hover:bg-gray-200 cursor-pointer">
          Contact Us
        </button>
      </div>

      {/* Hamburger (mobile) */}
      <button
        className="md:hidden text-white text-2xl"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {/* Mobile Menu */}
      {open && (
        <div className="absolute top-16 left-0 w-full bg-black/95 flex flex-col items-center space-y-6 py-6 md:hidden z-50">
          <a href="#home" className="text-lg font-semibold hover:text-gray-300">Home</a>
          <a href="#properties" className="text-lg font-semibold hover:text-gray-300">Properties</a>
          <a href="#agents" className="text-lg font-semibold hover:text-gray-300">Agents</a>
          <a href="#contact" className="text-lg font-semibold hover:text-gray-300">Pages</a>
          <a href="#contact" className="text-md font-bold bg-white text-green-700 px-6 py-2 rounded-lg hover:bg-gray-200 cursor-pointer">
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
}

export default Header;
