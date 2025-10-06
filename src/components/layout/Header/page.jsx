"use client";
import { useState, useEffect, useRef } from "react";
import { FiMenu } from "react-icons/fi";
import { FaRegMoon, FaRegUserCircle } from "react-icons/fa";
import { IoNotificationsOutline } from "react-icons/io5";
import Sidebar from "../side-bar";
import MobilSidebar from "../mobil-sidebar";
import { PiSquaresFour } from "react-icons/pi";
import { SlSettings } from "react-icons/sl";
import { MdOutlineLogout } from "react-icons/md";

export default function MainHeader({ children }) {
  const [openProfile, setOpenProfile] = useState(false);
  const [openLanguage, setOpenLanguage] = useState(false);

  const profileRef = useRef();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setOpenProfile(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const languages = [
    { code: "IN", name: "தமிழ்" },
    { code: "TR", name: "Türkçe" },
    { code: "IN", name: "हिन्दी" },
    { code: "ES", name: "Español" },
    { code: "PT", name: "Português" },
    { code: "FR", name: "Français" },
    { code: "JP", name: "日本語" },
    { code: "CN", name: "中文" },
    { code: "SA", name: "العربية" },
    { code: "GB", name: "English" },
  ];

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      setSidebarOpen(!mobile);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar open={sidebarOpen} />
      <MobilSidebar open={sidebarOpen} setOpen={setSidebarOpen} />

      <div
        className={`flex-1 bg-[#f9f7ef] transition-all duration-300 ${
          sidebarOpen && !isMobile ? "lg:ml-64" : "lg:ml-0"
        }`}
      >
        <nav className="px-6 py-4 bg-white shadow-sm sticky top-0 z-30">
          <div className="flex items-center justify-between max-w-[1350px] mx-auto">
            <button onClick={toggleSidebar} className="text-green-600 text-xl">
              <FiMenu />
            </button>

            <div className="flex items-center space-x-6">
              <div
                className="relative flex items-center text-xs cursor-pointer select-none"
                onMouseEnter={() => setOpenLanguage(true)}
                onMouseLeave={() => setOpenLanguage(false)}
              >
                <div>
                  <span className="text-gray-600 text-[9px] px-1 font-bold">
                    GB
                  </span>
                  <span className="text-[13px]">ENGLISH</span>
                </div>

                {openLanguage && (
                  <div className="absolute top-4 left-0 w-40 bg-white border border-gray-100 rounded-md shadow-md py-2 text-sm z-50">
                    {languages.map((lang, idx) => (
                      <div
                        key={idx}
                        className="flex items-center space-x-2 px-3 py-1.5 hover:bg-gray-100 rounded-md transition-all duration-150 cursor-pointer"
                      >
                        <span className="text-green-600 text-xs w-6">
                          {lang.code}
                        </span>
                        <span className="text-gray-800">{lang.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <FaRegMoon className="text-green-600 text-md  cursor-pointer" />

              <div className="relative">
                <IoNotificationsOutline className="text-green-600 text-lg cursor-pointer" />
                <span className="absolute -top-2 right-2 bg-red-400 text-white text-[10px] px-1 py-0.5 rounded-full">
                  10
                </span>
              </div>

              <div className="relative" ref={profileRef}>
                <FaRegUserCircle
                  size={22}
                  className="text-green-600 mx-2 cursor-pointer"
                  onClick={() => setOpenProfile((prev) => !prev)}
                />
                {openProfile && (
                  <div className="absolute right-0 mt-4 w-56  bg-white border border-gray-100 rounded-md shadow-lg text-sm z-50">
                    <div
                      className="items-center text-[13px]  pt-2   cursor-pointer transition-all duration-150"
                      onClick={() => setOpenProfile(false)}
                    >
                      <a href="/dashboard" className="flex gap-2 text-gray-500 px-4 py-2 hover:bg-gray-100 hover:text-[#2cb55f] rounded-md duration-300">
                        <PiSquaresFour className="text-lg" />
                        Dashboard
                      </a>
                      <a className="flex gap-2 text-gray-500 px-4 py-2 hover:bg-gray-100 hover:text-[#2cb55f] rounded-md duration-300">
                        <SlSettings className="text-lg" /> Edit Profile
                      </a>
                      <a href="/auth/sign-in" className="flex  gap-2 text-gray-500 px-4 py-2 hover:bg-gray-100 hover:text-[#2cb55f] rounded-md duration-300">
                        <MdOutlineLogout className="text-lg" />
                        Log Out
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        <div className="px-2 xl:p-6">{children}</div>
      </div>
    </div>
  );
}
