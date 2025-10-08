"use client";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";

import { PiSquaresFour } from "react-icons/pi";
import { FiSlack, FiMinus, FiTarget, FiUser } from "react-icons/fi";
import { IoExitOutline } from "react-icons/io5";
import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";
import { LuUsers } from "react-icons/lu";
import { LiaBandcamp } from "react-icons/lia";
import { TbSettings } from "react-icons/tb";
import { RiGlobalLine } from "react-icons/ri";

export default function MobilSidebar({ open, setOpen }) {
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
    setOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    router.push("/auth/sign-in");
    setOpen(false);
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
        { name: "Languages", path: "/international/languages" },
        { name: "Currencies", path: "/international/currencies" },
      ],
    },
    {
      name: "Online Store",
      icon: <FiTarget />,
      children: [
        { name: "View Store", path: "/store/view" },
        { name: "Store Customization", path: "/store/customization" },
        { name: "Store Settings", path: "/store/settings" },
      ],
    },
    {
      name: "Pages",
      icon: <FiSlack />,
      children: [{ name: "Coming Soon", path: "/store/pages" }],
    },
  ];

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/30 bg-opacity-40 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed top-14 left-0 h-full bg-white shadow-lg z-50 flex flex-col overflow-hidden
        transition-transform duration-300 ease-in-out
        ${open ? "translate-x-0" : "-translate-x-full"} w-64 lg:hidden`}
      >
        <div className="py-4 px-3 ">
          <img
            src="/assets/download.svg"
            alt="Logo"
            className="h-[32px] w-[135px] cursor-pointer"
          />
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-hide mt-4 px-3">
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
                    <span className="ml-3 text-sm font-bold">{item.name}</span>
                  </li>
                );
              } else {
                const isOpen = openMenus[item.name] || false;
                return (
                  <li key={item.name}>
                    <div
                      className="cursor-pointer p-3 rounded-lg flex items-center justify-between hover:text-green-600"
                      onClick={() => handleToggleMenu(item.name)}
                    >
                      <div className="flex items-center">
                        <span className="text-xl text-gray-500">
                          {item.icon}
                        </span>
                        <span className="ml-4 text-sm font-bold text-gray-500">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-gray-500 text-lg px-3.5 mr-auto my-auto">
                        {isOpen ? (
                          <MdKeyboardArrowDown />
                        ) : (
                          <MdKeyboardArrowRight />
                        )}
                      </span>
                    </div>

                    {isOpen && (
                      <ul className="ml-5 mt-2 space-y-2">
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
          <div className="px-3 py-10">
            <button
              className="cursor-pointer justify-center gap-3 flex mx-auto bg-[#14b8a6] text-sm text-white w-full py-2.5 rounded-md hover:bg-[#0b857a] transition-colors duration-200"
              onClick={handleLogout}
            >
              <IoExitOutline className="text-lg" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
