"use client";
import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { AiOutlineSlackSquare } from "react-icons/ai";
import { FiMinus, FiUsers, FiTarget } from "react-icons/fi";
import { IoExitOutline, IoCompassOutline } from "react-icons/io5";
import { MdKeyboardArrowRight, MdKeyboardArrowDown } from "react-icons/md";
import { PiSquaresFour } from "react-icons/pi";
import { LuUser } from "react-icons/lu";
import { SlSettings } from "react-icons/sl";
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
      icon: <AiOutlineSlackSquare />,
      children: [
        { icon: <FiMinus />, name: "Products", path: "/dashboard/products" },
        { icon: <FiMinus />, name: "Categories", path: "/catalog/categories" },
        { icon: <FiMinus />, name: "Attributes", path: "/catalog/attributes" },
        { icon: <FiMinus />, name: "Coupons", path: "/catalog/coupons" },
      ],
    },
    { name: "Customers", path: "/customers", icon: <FiUsers /> },
    { name: "Orders", path: "/orders", icon: <IoCompassOutline /> },
    { name: "Our Staff", path: "/staff", icon: <LuUser /> },
    { name: "Settings", path: "/settings", icon: <SlSettings /> },
    {
      name: "International",
      icon: <RiGlobalLine />,
      children: [
        {
          icon: <FiMinus />,
          name: "Languages",
          path: "/international/languages",
        },
        {
          icon: <FiMinus />,
          name: "Currencies",
          path: "/international/currencies",
        },
      ],
    },
    {
      name: "Online Store",
      icon: <FiTarget />,
      children: [
        { icon: <FiMinus />, name: "View Store", path: "/store/view" },
        {
          icon: <FiMinus />,
          name: "Store Customization",
          path: "/store/customization",
        },
        { icon: <FiMinus />, name: "Store Settings", path: "/store/settings" },
      ],
    },
    {
      name: "Pages",
      icon: <AiOutlineSlackSquare />,
      children: [
        {
          icon: <FiMinus />,
          name: "Coming Soon",
          path: "/store/pages",
        },
      ],
    },
  ];

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 lg:hidden z-40"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed top-15 left-0 h-full w-64 bg-white shadow-lg z-50
    transition-transform duration-300 ease-in-out
    ${open ? "translate-x-0" : "-translate-x-full"} lg:hidden`}
      >
        <div className="p-5 font-bold text-xl text-green-600">Admin Panel</div>

        <div className="h-[calc(100%-120px)] overflow-y-auto px-2">
          <ul className="p-2 space-y-2">
            {menuItems.map((item) => {
              if (!item.children) {
                return (
                  <li
                    key={item.name}
                    className={`cursor-pointer hover:text-green-600 p-3 rounded-lg flex items-center text-md transition-all duration-200 ${
                      pathname === item.path
                        ? "text-green-600"
                        : "hover:text-green-600"
                    }`}
                    onClick={() => handleNavigate(item.path)}
                  >
                    <span className="text-xl text-gray-500 hover:text-green-600">
                      {item.icon}
                    </span>
                    <span className="font-bold text-gray-500 text-sm ml-3">
                      {item.name}
                    </span>
                  </li>
                );
              } else {
                const isOpen = openMenus[item.name] || false;
                return (
                  <li key={item.name} className="text-sm hover:text-green-600">
                    <div
                      className="cursor-pointer p-3 rounded-lg flex items-center justify-between hover:text-green-600"
                      onClick={() => handleToggleMenu(item.name)}
                    >
                      <div className="flex items-center">
                        <span className="text-xl text-gray-500">
                          {item.icon}
                        </span>
                        <span className="font-bold text-gray-500 text-sm ml-3">
                          {item.name}
                        </span>
                      </div>
                      <span className="text-gray-500 text-lg px-3 mr-auto my-auto">
                        {isOpen ? (
                          <MdKeyboardArrowDown />
                        ) : (
                          <MdKeyboardArrowRight />
                        )}
                      </span>
                    </div>

                    {isOpen && (
                      <ul className="ml-5 space-y-2">
                        {item.children.map((child) => (
                          <li
                            key={`${item.name}-${child.name}`}
                            className={`cursor-pointer text-sm w-full rounded-md transition-all duration-200 ${
                              pathname === child.path
                                ? "text-green-600"
                                : "hover:text-green-600"
                            }`}
                            onClick={() => handleNavigate(child.path)}
                          >
                            <div className="flex gap-2 my-auto text-start">
                              <p className="my-auto"> {child.icon}</p>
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

        <div className="absolute bottom-6 w-full px-6">
          <button
            className="cursor-pointer justify-center gap-3 flex mx-auto bg-[#14b8a6] text-sm text-white w-full py-2.5 rounded-md hover:bg-[#0b857a] transition-colors duration-200"
            onClick={handleLogout}
          >
            <IoExitOutline className="text-lg" />
            <span>Log Out</span>
          </button>
        </div>
      </div>
    </>
  );
}
