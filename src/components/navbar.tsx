import { useState, useEffect } from "react";
import {
  FaBars,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
} from "react-icons/fa";
import { FaX } from "react-icons/fa6";

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("/"); // Default active link
  const [isOpen, setOpen] = useState(false);

  const icons = [
    { link: "#", icon: <FaFacebook /> },
    { link: "#", icon: <FaInstagram /> },
    { link: "#", icon: <FaWhatsapp /> },
    { link: "#", icon: <FaTwitter /> },
  ];

  const navbar = [
    { link: "/", name: "Home" },
    { link: "/about", name: "About" },
    { link: "/service", name: "Services" },
    { link: "/products", name: "Products" },
    { link: "/contact", name: "Contact" },
  ];

  const button = [
    {
      name: "Login",
      className:
        "bg-primary-color px-6 flex items-center justify-center py-2 rounded-md text-white ",
      link: "/login",
    },
    {
      name: "Register",
      className:
        "border-[1.5px] border-primary-color px-6 flex items-center justify-center py-2 rounded-md text-primary-color ",
      link: "/register",
    },
  ];

  // Synchronize active link with the current URL
  useEffect(() => {
    setActiveLink(window.location.pathname);
  }, []);

  return (
    <div className="flex flex-col  gap-0 sticky top-0">
      {/* Top bar */}
      <div className="bg-primary-color  px-4 md:px-10 py-2 md:flex justify-between items-center text-white font-medium hidden ">
        <p className="text-xs md:text-sm lg:text-md">
          Call us for any help : +250 000 000 000
        </p>
        <p className="text-xs md:text-sm lg:text-md">Made in Uganda Ltd</p>
        <div className="flex justify-center items-center gap-3 md:gap-5">
          {icons.map((item, index) => (
            <div key={index} className="flex items-center justify-center">
              <a href={item.link} className="text-sm md:text-base">
                {item.icon}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Navbar */}
      <div className="bg-white shadow-sm h-16 flex justify-between items-center px-4 md:px-10 gap-4 md:gap-0">
        {/* Logo */}
        <div className="flex gap-2 md:gap-4 items-center justify-center">
          <img
            src="/madeinug.jpg"
            alt="Logo"
            className="h-12 w-16 md:h-16 md:w-20 rounded-md"
          />
          <h1 className="font-bold text-gray-700 text-xs sm:text-sm md:text-lg lg:text-xl">
            Made In Uganda Online Ltd
          </h1>
        </div>

        {/* Navbar Links */}
        <div className="hidden lg:flex gap-5 items-center justify-center">
          {navbar.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <a
                href={item.link}
                onClick={() => setActiveLink(item.link)}
                className={`${
                  activeLink === item.link
                    ? "text-green-600 font-bold"
                    : "text-gray-700"
                } hover:text-green-600`}
              >
                {item.name}
              </a>
            </div>
          ))}

          {/* Buttons */}
          {button.map((item, index) => (
            <div key={index}>
              <a href={item.link} className={item.className}>
                {item.name}
              </a>
            </div>
          ))}
        </div>
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setOpen(!isOpen)}
            className="text-primary-color p-2"
          >
            {isOpen ? <FaX size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="lg:hidden bg-white flex flex-col w-full shadow-lg z-40">
          <div className="flex flex-col gap-4 px-4 md:px-10 py-6">
            {navbar.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <a
                  href={item.link}
                  onClick={() => {
                    setActiveLink(item.link);
                    setOpen(false);
                  }}
                  className={`${
                    activeLink === item.link
                      ? "text-green-600 font-bold"
                      : "text-gray-700"
                  } hover:text-green-600 text-base`}
                >
                  {item.name}
                </a>
              </div>
            ))}

            {/* Buttons */}
            <div className="flex flex-col gap-3 mt-4">
              {button.map((item, index) => (
                <div key={index}>
                  <a href={item.link} className={`${item.className} text-sm`}>
                    {item.name}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
