"use client";
import { useState, useEffect } from "react";
import { FaRegEdit } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import { IoMdArrowDropdown } from "react-icons/io";

export default function BulkactionButton({ disabled, selectedProducts }) {
  const [open, setOpen] = useState(false);
  const [actionType, setActionType] = useState("");
  const [hasVariants, setHasVariants] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  const handleApplyAction = () => {
    if (!actionType) return alert("Select an action first!");
    console.log(`Applying '${actionType}' to products:`, selectedProducts);
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        disabled={disabled}
        className={`gap-1 justify-center px-4 py-2 flex  text-white  rounded-md transition ${
          disabled
            ? "bg-[#f9b585] cursor-default  "
            : "bg-orange-500 cursor-pointer"
        }`}
      >
        <FaRegEdit className="my-auto" />
        <p className="text-sm my-auto">Bulk Action</p>
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-[9998]"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-[50%] bg-white shadow-lg z-[9999] transform transition-transform duration-300 flex flex-col ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center bg-[#f9fafb] px-6 py-6">
          <div>
            <h2 className="text-xl">Update Selected Products</h2>
            <p className="text-black text-sm">
              Apply changes to the selected Products from the list
            </p>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="p-3 rounded-full cursor-pointer   bg-white text-red-600  hover:bg-red-100 hover:text-black shadow-md  "
          >
            <FiX size={15} />
          </button>
        </div>

        <div className="px-6 overflow-y-auto h-[calc(100%-160px)] scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
          <div className="space-y-6 pt-8">
            <div className="flex gap-4">
              <label className="block w-1/2 text-sm">Categorys</label>
              <input
                type="text"
                className="w-full border border-gray-300 rounded-sm px-1 py-2 focus:outline-none text-md mb-8"
                placeholder="Select Category"
              />
            </div>

            <div className="flex gap-4 mt-6 relative">
              <label className="block w-1/2 text-sm">Default Category</label>
              <div className="w-full relative">
                <select className="w-full border text-gray-400 border-gray-300 rounded-sm py-1.5 px-1 appearance-none focus:outline-none focus:ring-1 focus:ring-teal-500">
                  <option>Default Category</option>
                  <option>No Options Available</option>
                </select>
                <span className="pointer-events-none text-2xl absolute right-2 top-1/2 transform -translate-y-1/2 text-black">
                  <IoMdArrowDropdown />
                </span>
              </div>
            </div>
            <div className="flex w-full pb-3 ">
              <label className="block  text-sm">Published </label>
              <div className="w-[66%] ml-auto">
                <button
                  onClick={() => setHasVariants(!hasVariants)}
                  className={`relative flex items-center  cursor-pointer w-20 h-[30px]  rounded-full transition-colors duration-300 ${
                    hasVariants ? "bg-green-700" : "bg-red-500"
                  }`}
                >
                  <span
                    className={`absolute left-0.5 w-7 h-7 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                      hasVariants ? "translate-x-12" : "translate-x-0"
                    }`}
                  />
                  <span className="text-sm mr-2 ml-auto">
                    {hasVariants ? (
                      <span className="text-white mr-8">Yes</span>
                    ) : (
                      <span className="text-white mr-2">No</span>
                    )}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex gap-4">
              <label className="block w-1/2 text-sm">Product Tags</label>
              <input
                type="text"
                className="w-full border bg-gray-100 border-gray-200 rounded-md px-1 py-2 focus:outline-none text-sm"
                placeholder="Product Tag (Write then press enter to add new tag)"
              />
            </div>
          </div>
        </div>

        <footer className="flex justify-end gap-6 px-6 py-8 text-sm bg-[#f9fafb]">
          <button
            onClick={() => setOpen(false)}
            className="py-2 border max-w-[44%] border-gray-200 w-full rounded-md hover:bg-white bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleApplyAction}
            className="py-2 w-full bg-[#10b77f]  text-white rounded-md hover:bg-teal-600"
          >
            Bulk Update Products
          </button>
        </footer>
      </div>
    </>
  );
}
