"use client";
import { useState, useRef, useEffect } from "react";
import { MdOutlineFileUpload, MdOutlineFileDownload } from "react-icons/md";
import { FaRegEdit, FaRegFileCode, FaRegFileAlt } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FiPlus } from "react-icons/fi";
import AddProductButton from "@/app/(marketing)/components/addtocart";
import BulkactionButton from "@/app/(marketing)/components/bulkaction";
import Tableproduct from "@/app/components/Table-product/page";
import DeleteProduct from "@/app/(marketing)/components/deleteproduct";

export default function Products() {
  const [currentPage, setCurrentPage] = useState(1);
  const [openExport, setOpenExport] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [file, setFile] = useState(null);
  const dropdownRef = useRef(null);
  const [selectedProducts, setSelectedProducts] = useState([]);

  const handleFileChange = (e) => setFile(e.target.files[0]);

  const handleImportNow = () => {
    if (file) {
      console.log("Importing:", file.name);
      setShowImport(false);
      setFile(null);
    }
  };

  const handleExport = (type) => {
    console.log(`Exporting as ${type}`);
    setOpenExport(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenExport(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f7f4] max-w-[1350px] mx-auto py-3">
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 pb-8">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>

        <div className="flex flex-col xl:flex-row gap-2 items-center">
          <div className="relative flex items-center gap-2" ref={dropdownRef}>
            <button
              onClick={() => {
                setOpenExport((prev) => !prev);
                setShowImport(false);
              }}
              className="gap-1 items-center cursor-pointer bg-gray-100 border border-gray-200 flex px-3 py-2 rounded-md transition"
            >
              <MdOutlineFileUpload className="my-auto text-xs xl:text-sm text-gray-400" />
              <p className="text-xs">Export</p>
            </button>

            {openExport && (
              <div className="absolute left-0 top-0 mt-9 w-56 text-sm bg-white text-gray-500 border border-gray-200 rounded-md shadow-lg z-10">
                <button
                  onClick={() => handleExport("CSV")}
                  className="w-full flex gap-3 px-4 py-2 text-sm hover:bg-gray-100"
                >
                  <FaRegFileAlt /> <p>Export to CSV</p>
                </button>
                <button
                  onClick={() => handleExport("JSON")}
                  className="w-full flex gap-3 px-4 py-2 text-sm hover:bg-gray-100"
                >
                  <FaRegFileCode /> <p>Export to JSON</p>
                </button>
              </div>
            )}

            {!showImport && (
              <button
                onClick={() => {
                  setShowImport(true);
                  setOpenExport(false);
                }}
                className="gap-1 cursor-pointer bg-gray-100 border border-gray-200 flex px-3 py-2 rounded-md transition"
              >
                <MdOutlineFileDownload className="my-auto text-xs xl:text-sm text-gray-400" />
                <p className="text-xs">Import</p>
              </button>
            )}

            {showImport && (
              <div className="flex gap-2 items-center">
                <button
                  onClick={() => setShowImport(false)}
                  className="px-3 py-2 flex gap-1 bg-gray-200 rounded-md text-sm hover:bg-gray-300 transition"
                >
                  <MdOutlineFileDownload className="my-auto text-xs xl:text-sm text-gray-400" />
                  <p className="text-xs">Import</p>
                </button>
                <label className="cursor-pointer border border-dashed border-green-500 rounded-md px-3 py-2 text-xs text-black whitespace-nowrap">
                  Select Your JSON Products File
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>

                <button
                  onClick={handleImportNow}
                  className="gap-1 cursor-pointer bg-[#0ea5e9] text-white flex px-4 text-sm py-2 rounded-md transition whitespace-nowrap"
                >
                  <p className="px-1 my-auto">
                    <FiPlus />
                  </p>
                  Import Now
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col xl:flex-row gap-2 w-full">
            <BulkactionButton disabled={selectedProducts.length === 0} />
            <DeleteProduct disabled={selectedProducts.length === 0} />
            <AddProductButton />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <Tableproduct
          itemsPerPage={1}
          currentPage={currentPage}
          selectedProducts={selectedProducts}
          setSelectedProducts={setSelectedProducts}
        />{" "}
      </div>
    </div>
  );
}
