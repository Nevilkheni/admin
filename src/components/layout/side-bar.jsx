"use client";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { PiSquaresFour } from "react-icons/pi";
import { IoExitOutline, IoCompassOutline } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import { AiOutlineSlackSquare } from "react-icons/ai";
import { FiMinus, FiTarget } from "react-icons/fi";
import { FiSlack } from "react-icons/fi";
import { TbSettings } from "react-icons/tb";
import { LiaBandcamp } from "react-icons/lia";

import { LuUsers } from "react-icons/lu";

import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";
import { RiGlobalLine } from "react-icons/ri";

export default function Sidebar({ open }) {
  const router = useRouter();
  const pathname = usePathname();

  const [openMenus, setOpenMenus] = useState({});

  const handleToggleMenu = (menuName) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuName]: !prev[menuName],
    }));
  };

  const handleNavigate = (path) => {
    router.push(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    router.push("/auth/sign-in");
  };

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <PiSquaresFour /> },
    {
      name: "Catalog",
      icon: <FiSlack />,
      children: [
        { name: "Products", path: "/dashboard/products" },
        { name: "Categories", path: "/catalog/categories" },
        { name: "Attributes", path: "/catalog/attributes" },
        { name: "Coupons", path: "/catalog/coupons" },
      ],
    },
    { name: "Customers", path: "/customers", icon: <LuUsers /> },
    { name: "Orders", path: "/orders", icon: <LiaBandcamp /> },
    { name: "Our Staff", path: "/staff", icon: <FiUser /> },
    { name: "Settings", path: "/settings", icon: <TbSettings /> },
    {
      name: "International",
      icon: <RiGlobalLine />,
      children: [
        {
          name: "Languages",
          path: "/international/languages",
        },
        {
          name: "Currencies",
          path: "/international/currencies",
        },
      ],
    },
    {
      name: "Online Store",
      icon: <FiTarget />,
      children: [
        { name: "View Store", path: "/store/view" },
        {
          name: "Store Customization",
          path: "/store/customization",
        },
        { name: "Store Settings", path: "/store/settings" },
      ],
    },
    {
      name: "Pages",
      icon: <FiSlack />,
      children: [
        {
          name: "Coming Soon",
          path: "/store/pages",
        },
      ],
    },
  ];

  return (
    <div
      className={`fixed top-0 left-0 h-full bg-white  z-40
        transition-all duration-300 ease-in-out flex flex-col overflow-hidden
        ${open ? "w-64" : "w-0"} hidden lg:flex`}
    >
      <div
        className={`py-4 px-3  font-bold text-xl text-green-600 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      >
        <img
          src="/assets/download.svg"
          className="h-[32px] w-[135px] cursor-pointer"
        />
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide mt-5 px-3">
        <ul className="space-y-1.5">
          {menuItems.map((item) => {
            if (!item.children) {
              return (
                <li
                  key={item.name}
                  className={`cursor-pointer hover:text-green-600 p-3 rounded-lg flex items-center text-md transition-all duration-200 ${
                    pathname === item.path
                      ? "text-green-600 font-bold"
                      : "text-gray-500"
                  }`}
                  onClick={() => handleNavigate(item.path)}
                >
                  <span className="text-[23px]">{item.icon}</span>
                  <span
                    className={`ml-3 text-sm font-bold transition-all duration-300 ${
                      open ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {item.name}
                  </span>
                </li>
              );
            } else {
              const isOpen = openMenus[item.name] || false;
              return (
                <li key={item.name}>
                  <div
                    className="cursor-pointer p-3 rounded-lg flex items-center justify-between hover:text-green-600 "
                    onClick={() => handleToggleMenu(item.name)}
                  >
                    <div className="flex items-center">
                      <span className="text-xl text-gray-500">{item.icon}</span>
                      <span
                        className={`ml-4 text-sm font-bold text-gray-500 transition-all duration-300 ${
                          open ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                    {open && (
                      <span className="text-gray-500 text-lg px-3.5 mr-auto my-auto">
                        {isOpen ? (
                          <MdKeyboardArrowDown />
                        ) : (
                          <MdKeyboardArrowRight />
                        )}
                      </span>
                    )}
                  </div>

                  {isOpen && open && (
                    <ul className="ml-5 my-1 space-y-2 mb-7 ">
                      {item.children.map((child) => (
                        <li
                          key={`${item.name}-${child.name}`}
                          className={`cursor-pointer text-sm w-full rounded-md transition-all duration-200 ${
                            pathname === child.path
                              ? "text-green-600 font-bold"
                              : "text-gray-500"
                          }`}
                          onClick={() => handleNavigate(child.path)}
                        >
                          <div className="flex gap-1 my-auto text-start">
                            <p className="my-auto">
                              <FiMinus />
                            </p>
                            <p>{child.name}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            }
          })}
        </ul>
      </div>

      <div className="p-6">
        <button
          className="cursor-pointer justify-center gap-3 flex mx-auto bg-[#14b8a6] text-sm text-white w-full py-2.5 rounded-md hover:bg-[#0b857a] transition-colors duration-200"
          onClick={handleLogout}
        >
          <IoExitOutline className="text-lg" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}
