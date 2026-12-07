import { useState } from "react";
import Logo from "./reusable/Logo.jsx";

export default function HeroSection() {
  const [navOpen, setNavOpen] = useState(false);

  const handleToggleMenu = () => {
    setNavOpen((prev) => !prev);
  };

  const handleBackgroundClick = (e) => {
    if (
      e.target.classList.contains("mob-background") ||
      e.target.classList.contains("nav-item")
    )
      setNavOpen(false);
  };

  return (
    <header className="bg-white relative">
      <div className="mx-auto flex items-center justify-between xl:justify-start  pt-10 w-[87.2%] md:w-[91.66%] xl:w-[77.08%] xl:gap-12 pb-6 md:pb-23 xl:pb-18 bg-white">
        <Logo type="header" />

        {/* Mobile button */}
        <button
          className={`cursor-pointer xl:hidden ${navOpen ? "hidden" : ""}`}
          onClick={handleToggleMenu}
          type="button"
        >
          <svg width="24" height="18" xmlns="http://www.w3.org/2000/svg">
            <g fill="#000" fillRule="evenodd" opacity=".5">
              <path d="M0 0h24v2H0zM0 8h24v2H0zM0 16h24v2H0z" />
            </g>
          </svg>
        </button>

        {/* Mob menu */}
        <div
          className={`mob-background fixed inset-0  overflow-y-auto overscroll-contain xl:hidden ${!navOpen ? "hidden" : ""} z-10`}
          onClick={handleBackgroundClick}
        >
          <div className="mx-auto flex flex-col w-[87.2%] md:w-[91.66%] xl:w-[77.08%]">
            <button
              className="cursor-pointer mt-11.5 mb-6 ml-auto"
              onClick={handleToggleMenu}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20">
                <g fillRule="evenodd" opacity=".5">
                  <path d="M2.222.808l16.97 16.97-1.414 1.414L.808 2.222z" />
                  <path d="M.808 17.778L17.778.808l1.414 1.414-16.97 16.97z" />
                </g>
              </svg>
            </button>

            <nav className="bg-purple-950 rounded-[10px] text-white preset-6-b flex flex-col gap-8 items-center justify-center py-9 px-4 top-0">
              <ul className="w-full flex flex-col items-center justify-center gap-8">
                <li className="nav-item">Features</li>
                <li className="nav-item">Pricing</li>
                <li className="nav-item">Resources</li>
                <hr className="w-full border-gray-500/25" />
              </ul>
              <button className="nav-item w-full">Login</button>
              <button className="nav-item w-full md:preset-5-b bg-blue-400 hover:bg-blue-300 active:bg-blue-300 py-2.5 rounded-full">
                Sign Up
              </button>
            </nav>
          </div>
        </div>

        {/* Desktop menu */}
        <nav className="hidden preset-7-b xl:flex gap-8 items-center justify-between w-full">
          <ul className="w-full flex items-center justify-start gap-8 text-gray-500">
            <li className="hover:text-gray-900 active:text-gray-900">
              Features
            </li>
            <li className="hover:text-gray-900 active:text-gray-900">
              Pricing
            </li>
            <li className="hover:text-gray-900 active:text-gray-900">
              Resources
            </li>
          </ul>
          <button className=" ml-auto text-gray-500 hover:text-gray-900 active:text-gray-900">
            Login
          </button>
          <button className="ml-auto text-white px-6 py-2 basis-32 max-w-26.5 bg-blue-400 hover:bg-blue-300 active:bg-blue-300 rounded-full">
            Sign Up
          </button>
        </nav>
      </div>
    </header>
  );
}
