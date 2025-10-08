"use client";
import { useState, useEffect } from "react";
import { Switch } from "@headlessui/react";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiMiniMagnifyingGlassPlus } from "react-icons/hi2";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import PaginationComponent from "@/app/components/PaginationComponent";
import { MdKeyboardArrowDown } from "react-icons/md";
import UpdateProductButton from "@/app/(marketing)/components/Update Products";
import DeleteProduct from "@/app/(marketing)/components/deleteproduct";
import productData from "@/app/data/productmenu.json";


export default function Tableproduct({
  currentProducts = [],
  selectedProducts = [],
  setSelectedProducts = () => {},
}) {
  const [editOpen, setEditOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [tooltipIndex, setTooltipIndex] = useState(null);
  const [openCategory, setOpenCategory] = useState(false);
  const [openPrice, setOpenPrice] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Category");
  const [selectedPrice, setSelectedPrice] = useState("Price");

  const categories = [
    "Category",
    "All",
    "Boopathi",
    "Baby Food",
    "Rui",
    "Tuna",
    "Beef",
    "Fish",
    "Meat",
    "Fish & Meat",
    "Orange",
    "Apple",
  ];

  const sortOptions = [
    "Low to High",
    "High to Low",
    "Published",
    "Unpublished",
    "Status - Selling",
    "Status - Out of Stock",
    "Date Added (Asc)",
    "Date Added (Desc)",
    "Date Updated (Asc)",
    "Date Updated (Desc)",
  ];

  const initialProducts =
    (currentProducts?.length ? currentProducts : productData) || [];

  const [publishedState, setPublishedState] = useState(
    initialProducts.map((p) => !!p.published)
  );

  useEffect(() => {
    if (currentProducts?.length) {
      setPublishedState(currentProducts.map((p) => !!p.published));
    }
  }, [currentProducts]);

  const togglePublished = (index) => {
    const newState = [...publishedState];
    newState[index] = !newState[index];
    setPublishedState(newState);
  };

  const [search, setSearch] = useState("");
  const filteredProducts = initialProducts.filter((p) =>
    p?.name?.toLowerCase().includes(search.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (selectedPrice) {
      case "Low to High":
        return (a?.price || 0) - (b?.price || 0);
      case "High to Low":
        return (b?.price || 0) - (a?.price || 0);
      case "Published":
        return (
          (b?.published === true ? 1 : 0) - (a?.published === true ? 1 : 0)
        );
      case "Unpublished":
        return (
          (a?.published === true ? 1 : 0) - (b?.published === true ? 1 : 0)
        );
      case "Status - Selling":
        return a?.status === "Selling" ? -1 : 1;
      case "Status - Out of Stock":
        return a?.status === "Out of Stock" ? -1 : 1;
      case "Date Added (Asc)":
        return (a?.id || 0) - (b?.id || 0);
      case "Date Added (Desc)":
        return (b?.id || 0) - (a?.id || 0);
      default:
        return 0;
    }
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = paginatedProducts.map((p) => p?.id).filter(Boolean);
      setSelectedProducts(allIds);
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectRow = (id) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white rounded-b-md p-5 ">
      <div className="rounded-t-lg  pb-5 flex flex-col gap-3 sm:gap-4 items-center sm:flex-row">
        <div className="border border-gray-200 text-gray-900 flex text-sm rounded-md w-full">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search Product"
            className="outline-none text-sm px-3 py-[9px]  w-full "
          />
          <MagnifyingGlassIcon className="w-4.5 h-4.5 mx-4 my-auto text-gray-500 " />
        </div>

        <div className="relative w-full">
          <button
            onClick={() => {
              setOpenCategory(!openCategory);
              setOpenPrice(false);
            }}
            className="border border-gray-200 px-3 py-[9px] text-sm rounded-md w-full flex justify-between items-center bg-white cursor-pointer"
          >
            {selectedCategory}
            <MdKeyboardArrowDown
              className={`text-gray-500 w-4.5 h-4.5 transition-transform duration-200 ${
                openCategory ? "" : ""
              }`}
            />
          </button>
          {openCategory && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-md">
              {categories.map((item) => (
                <div
                  key={item}
                  onClick={() => {
                    setSelectedCategory(item);
                    setOpenCategory(false);
                  }}
                  className={`px-6 py-1 rounded-md m-1 text-sm cursor-pointer hover:bg-gray-100 ${
                    selectedCategory === item ? "bg-gray-50 font-medium" : ""
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="relative w-full">
          <button
            onClick={() => {
              setOpenPrice(!openPrice);
              setOpenCategory(false);
            }}
            className="border border-gray-200 px-3 py-[9px] text-sm rounded-md w-full flex justify-between items-center bg-white cursor-pointer"
          >
            {selectedPrice}
            <MdKeyboardArrowDown
              className={`text-gray-500 w-4.5 h-4.5 transition-transform duration-200 ${
                openPrice ? "" : ""
              }`}
            />
          </button>
          {openPrice && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-md">
              {sortOptions.map((item) => (
                <div
                  key={item}
                  onClick={() => {
                    setSelectedPrice(item);
                    setOpenPrice(false);
                  }}
                  className={`px-6 py-1 rounded-md m-1 text-sm cursor-pointer hover:bg-gray-100 ${
                    selectedPrice === item ? "bg-gray-50 font-medium" : ""
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-2 xl:max-w-[160px] w-full">
          <button className="bg-green-500 cursor-pointer w-full text-white xl:px-4 py-[9px] text-sm rounded-md hover:bg-green-600 transition">
            Filter
          </button>
          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory("Category");
              setSelectedPrice("Price");
              setOpenCategory(false);
              setOpenPrice(false);
            }}
            className="border-0.5 cursor-pointer bg-gray-100 border w-full border-gray-200 xl:px-4 py-[9px] rounded-md hover:bg-white text-sm transition"
          >
            Reset
          </button>
        </div>
      </div>

      {/* tabl ------------------------------------------------------------------------*/}

      <div className=" mb-4 border border-gray-200 rounded-md ">
        <table className="w-full text-left overflow-x-auto ">
          <thead>
            <tr className="bg-gray-100 font-semibold uppercase  text-xs h-10 text-black">
              <th className="px-3">
                <input
                  type="checkbox"
                  checked={
                    selectedProducts.length === paginatedProducts.length &&
                    paginatedProducts.length > 0
                  }
                  onChange={handleSelectAll}
                />
              </th>
              <th className="px-3">PRODUCT NAME</th>
              <th className="px-3">CATEGORY</th>
              <th className="px-3">PRICE</th>
              <th className="px-3">SALE PRICE</th>
              <th className="px-3">STOCK</th>
              <th className="px-3">STATUS</th>
              <th className="px-3 text-center">VIEW</th>
              <th className="px-3 text-center">PUBLISHED</th>
              <th className="px-3 text-end">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.map((p, index) => (
              <tr
                key={p?.id || index}
                className="border-t-1 border-gray-200 h-[43px] text-sm hover:bg-gray-50 transition-colors"
              >
                <td className="px-3 ">
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(p?.id)}
                    onChange={() => handleSelectRow(p?.id)}
                  />
                </td>
                <td className="px-3.5 py-1 flex gap-3 items-center">
                  <img
                    src={p?.img}
                    className="w-8 h-8 bg-gray-50 rounded-full object-cover"
                  />
                  <span>{p?.name}</span>
                </td>
                <td className="px-3 py-0">{p?.category}</td>
                <td className="px-3 font-bold">
                  ${(p?.price || 0).toFixed(2)}
                </td>
                <td className="px-3 font-bold">
                  ${(p?.salePrice || 0).toFixed(2)}
                </td>
                <td className="px-3">{(p?.stock || 0).toLocaleString()}</td>
                <td className="px-3 min-w-[80px]">
                  <span
                    className={`px-2 py-1 rounded-md font-light text-xs ${
                      p?.status === "Selling"
                        ? "bg-[#14b8a6] px-2 text-white"
                        : "border border-gray-200 text-black"
                    }`}
                  >
                    {p?.status}
                  </span>
                </td>
                <td className="px-3 relative text-center">
                  <button
                    className="text-gray-400  text-[21px] cursor-pointer hover:text-green-600 transition-colors"
                    onMouseEnter={() => setTooltipIndex(`view-${p?.id}`)}
                    onMouseLeave={() => setTooltipIndex(null)}
                  >
                    <HiMiniMagnifyingGlassPlus />
                  </button>
                  {tooltipIndex === `view-${p?.id}` && (
                    <div className="absolute cursor-pointer bottom-full left-1/2 transform -translate-x-1/2 px-3 py-2 text-sm bg-[#119166] text-white rounded-md shadow-lg whitespace-nowrap z-50">
                      View
                      <div className="absolute cursor-pointer top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[#119166]"></div>
                    </div>
                  )}
                </td>

                <td className="px-3 text-center ">
                  <Switch.Group as="div">
                    <Switch
                      checked={
                        publishedState[
                          index + (currentPage - 1) * itemsPerPage
                        ] || false
                      }
                      onChange={() =>
                        togglePublished(
                          index + (currentPage - 1) * itemsPerPage
                        )
                      }
                      className={`${
                        publishedState[index + (currentPage - 1) * itemsPerPage]
                          ? "bg-[#2f855a]"
                          : "bg-red-700"
                      } inline-flex h-[15px] w-[30px] items-center rounded-full cursor-pointer  transition-colors`}
                    >
                      <span
                        className={`${
                          publishedState[
                            index + (currentPage - 1) * itemsPerPage
                          ]
                            ? "translate-x-4"
                            : "translate-x-0"
                        } inline-block w-[13px] h-[13px]  relative bg-white rounded-full  shadow-sm transform transition-transform `}
                      />
                    </Switch>
                  </Switch.Group>
                </td>

                <td className="flex text-gray-400 items-center h-full w-full text-xl justify-end px-3 ">
                  <button
                    className="my-auto  p-2 hover:text-green-600 cursor-pointer "
                    onClick={() => {
                      setEditingProduct(p);
                      setEditOpen(true);
                    }}
                  >
                    <FiEdit />
                  </button>
                  <DeleteProduct
                    trigger={
                      <button className="my-auto p-2 hover:text-red-500 cursor-pointer">
                        <RiDeleteBin6Line />
                      </button>
                    }
                    onConfirm={() => {
                      console.log("Deleted:", p?.name);
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <UpdateProductButton
          open={editOpen}
          setOpen={setEditOpen}
          product={editingProduct}
        />
      </div>

      {/* tableend-------------------------------------------------- */}

      <PaginationComponent
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}
