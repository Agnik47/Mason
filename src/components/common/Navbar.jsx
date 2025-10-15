import React, { useState } from "react";
import { assets, navlogos } from "../../assets/asssets";

const navLinks = [
  { title: "Developers", isDropdown: false },
  { title: "Products", isDropdown: true },
  { title: "Use Cases", isDropdown: true },
  { title: "Pricing", isDropdown: false },
  { title: "Resources", isDropdown: true },
  { title: "Talk to us", isDropdown: false },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  return (
    <nav className="w-full fixed top-0 left-0 z-40 bg-white shadow-sm flex flex-col">
      {/* Top section */}
      <div className="w-full bg-gray-50 flex items-center justify-center px-4 sm:px-8 py-2">
        <p className="text-sm text-gray-700 mr-3 whitespace-nowrap">
          Works seamlessly with
        </p>
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {navlogos.map((logo, index) => (
            <img
              key={index}
              src={logo}
              alt={`NavLogo${index}`}
              className="h-6 sm:h-7 object-contain"
            />
          ))}
        </div>
      </div>

      {/* Bottom section */}
      <div className="w-full flex items-center justify-between px-5 sm:px-8 md:px-12 lg:px-48 py-4 bg-white relative">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <img src={assets.mansonLogo} alt="" />
          <span className="text-2xl font-bold text-[#22215B] ml-2">mason</span>
        </div>

        {/* Center: Nav links (Desktop) */}
        <div className="hidden lg:flex flex-row items-center gap-8 ml-8">
          {navLinks.map((link, i) => (
            <div
              key={i}
              className="flex items-center text-gray-600 text-base font-medium cursor-pointer hover:text-[#22215B]"
            >
              {link.title}
              {link.isDropdown && (
                <i className="ri-arrow-down-s-line text-lg ml-1"></i>
              )}
            </div>
          ))}
        </div>

        {/* Right: Button (Desktop) */}
        <button className="hidden lg:block border-2 cursor-pointer border-[#3F37C9] text-[#3F37C9] hover:text-white rounded-lg px-5 py-2 font-semibold transition hover:bg-[#3F37C9] duration-400 hover:shadow">
          Start for free
        </button>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-3xl text-[#22215B] focus:outline-none"
        >
          <i className={menuOpen ? "ri-close-line" : "ri-menu-line"}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed top-0 right-0 h-full w-[80%] sm:w-[65%] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col px-6 pt-6 pb-10 h-full">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <span>{assets.mansonLogo}</span>
              <span className="text-2xl font-bold text-[#22215B]">mason</span>
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-3xl text-gray-700"
            >
              <i className="ri-close-line"></i>
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            {navLinks.map((link, i) => (
              <div key={i} className="flex flex-col">
                <div
                  onClick={() =>
                    link.isDropdown ? toggleDropdown(i) : setMenuOpen(false)
                  }
                  className="flex justify-between items-center text-gray-800 text-lg font-medium cursor-pointer hover:text-[#3F37C9] py-2 border-b border-gray-100"
                >
                  {link.title}
                  {link.isDropdown && (
                    <i
                      className={`ri-arrow-down-s-line text-lg transition-transform duration-200 ${
                        openDropdown === i ? "rotate-180" : ""
                      }`}
                    ></i>
                  )}
                </div>

                {/* Dropdown Content */}
                {link.isDropdown && openDropdown === i && (
                  <div className="pl-4 py-2 text-gray-600 text-sm border-b border-gray-100">
                    <p className="py-1 cursor-pointer hover:text-[#3F37C9]">
                      Sub Option 1
                    </p>
                    <p className="py-1 cursor-pointer hover:text-[#3F37C9]">
                      Sub Option 2
                    </p>
                    <p className="py-1 cursor-pointer hover:text-[#3F37C9]">
                      Sub Option 3
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="mt-auto pt-6">
            <button className="w-full border-2 border-[#3F37C9] text-[#3F37C9] hover:bg-[#3F37C9] hover:text-white transition-all duration-300 font-semibold py-3 rounded-md">
              Start for free
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
