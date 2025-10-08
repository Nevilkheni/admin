"use client";
import { useState, useEffect } from "react";
import { MdAdd } from "react-icons/md";
import { FiX } from "react-icons/fi";
import { FiUploadCloud } from "react-icons/fi";

export default function AddProductButton() {
  const [open, setOpen] = useState(false);
  const [hasVariants, setHasVariants] = useState(false);

  const languages = [
    "ta",
    "tr",
    "hi",
    "es",
    "pt",
    "fr",
    "ja",
    "zh",
    "ar",
    "en",
    "bn",
  ];
  const [selected, setSelected] = useState("en");

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  return (
    <>
      <div>
        <button
          onClick={() => setOpen(true)}
          className="gap-1 cursor-pointer w-full  justify-center bg-[#14b8a6] px-4 py-2 text-white flex rounded-md hover:bg-teal-600 transition"
        >
          <MdAdd className="my-auto" />
          <p className="text-sm my-auto">Add Product</p>
        </button>

        {open && (
          <div
            className="fixed inset-0 bg-black/40 z-[9998]"
            onClick={() => setOpen(false)}
          />
        )}

        <div
          className={`fixed top-0 right-0 h-full w-[85%]  bg-white shadow-lg z-[9999] transform transition-transform duration-300 flex flex-col ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center bg-[#f9fafb] px-6 py-6">
            <div>
              <h2 className="text-xl ">Add Product</h2>
              <p className="text-bleck text-sm">
                Add your product and necessary information from here
              </p>
            </div>
            <div className="flex    gap-10">
              <select
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="border text-sm    border-green-500 rounded-md flex px-2 pr-8 bg-gray-100 h-8  focus:outline-none"
              >
                {languages.map((lang) => (
                  <option
                    key={lang}
                    value={lang}
                    className="text-center my-auto"
                  >
                    {lang}
                  </option>
                ))}
              </select>
              <button
                onClick={() => setOpen(false)}
                className="p-3 rounded-full cursor-pointer  bg-white text-red-600  hover:bg-red-100 hover:text-black shadow-md  "
              >
                <FiX size={15} />
              </button>
            </div>
          </div>
          <div className="border-b px-6 border-gray-200 flex justify-between">
            <button className="px-2 py-2 cursor-pointer text-teal-600 border-b-2 border-teal-600 font-medium">
              Basic Info
            </button>
            <div className="flex items-center space-x-3">
              <span className="text-orange-500 text-sm">
                Does this product have variants?
              </span>

              <button
                onClick={() => setHasVariants(!hasVariants)}
                className={`relative flex items-center w-14 h-6 rounded-full transition-colors duration-300 ${
                  hasVariants ? "bg-green-700" : "bg-red-500"
                }`}
              >
                <span
                  className={`absolute left-0.5 w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                    hasVariants ? "translate-x-8" : "translate-x-0"
                  }`}
                />
                <span className="text-sm  mr-2 ml-auto">
                  {hasVariants ? (
                    <span className="text-white mr-4 ">Yes</span>
                  ) : (
                    <span className="text-white">No</span>
                  )}
                </span>
              </button>
            </div>
          </div>

          <div className="px-6  overflow-y-auto h-[calc(100%-80px)] ">
            <div>
              <div className="flex pt-8 ">
                <label className="block  text-sm ">Product Title/Name</label>
                <input
                  type="text"
                  className="w-[66%] ml-auto border border-gray-200 rounded-md px-3 py-2  focus:outline-none focus:ring-1 focus:ring-teal-500 text-sm"
                  placeholder="Product Title/Name"
                />
              </div>
              <div className="flex py-6">
                <label className="block  text-sm font-medium">
                  Product Description
                </label>
                <textarea
                  rows="4"
                  className="w-[66%] ml-auto border border-gray-300 bg-[#f3f4f6] rounded-md px-3 py-2  focus:outline-none focus:ring-1  text-sm"
                  placeholder="Product Description"
                ></textarea>
              </div>
              <div className=" flex">
                <label className="block  text-sm font-medium">
                  Product Images
                </label>
                <div className="mb-2 w-[66%] ml-auto border-2  border-dashed border-gray-300 rounded-md flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:border-teal-500 transition">
                  <p className="px-2 py-1 text-3xl text-green-600">
                    <FiUploadCloud />
                  </p>

                  <p className="text-sm ">Drag your images here</p>
                  <p className="text-gray-400 text-xs mt-1">
                    (Only *.jpeg, *.webp and *.png images will be accepted)
                  </p>
                </div>
              </div>
              <div className="flex py-6">
                <label className="block text-sm ">Product SKU </label>
                <input
                  type="text"
                  className="w-[66%] ml-auto border border-gray-300 rounded-md px-3 py-2  focus:outline-none   text-sm"
                  placeholder="Product SKU"
                />
              </div>
              <div className="flex ">
                <label className="block  text-sm ">Product Barcode</label>
                <input
                  type="text"
                  className="w-[66%] ml-auto border border-gray-300 rounded-md px-3 py-2  focus:outline-none text-sm"
                  placeholder="Product Barcode"
                />
              </div>
              <div className="flex py-6">
                <label className="block  text-sm ">Category</label>
                <input
                  type="text"
                  className="w-[66%] ml-auto border border-gray-300 rounded-md px-3 py-2  focus:outline-none  text-sm"
                  placeholder="Select Category"
                />
              </div>
              <div className="flex">
                <label className="block   text-sm">Default Category</label>
                <select className="w-[66%] ml-auto border text-gray-400 border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none placeholder:DefoultCategory ">
                  <option>Default Category</option>
                  <option>No Options Available</option>
                </select>
              </div>
              <div className="flex py-6">
                <label className="block  text-sm ">Sale Price</label>
                <div className="flex items-center w-[66%] ml-auto border border-gray-300 rounded-md overflow-hidden">
                  <span className="px-3 text-gray-500 bg-gray-50 border-r h-full items-center flex text-sm border-gray-300">
                    $
                  </span>
                  <input
                    type="text"
                    className="w-full px-3 py-2 text-sm focus:outline-none"
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="flex">
                <label className="block  text-sm ">Sale Price</label>
                <div className="flex items-center w-[66%] ml-auto border border-gray-300 rounded-md overflow-hidden">
                  <span className="px-3 text-gray-500 bg-gray-50 border-r h-full items-center flex text-sm border-gray-300">
                    $
                  </span>
                  <input
                    type="text"
                    className="w-full px-3 py-2 text-sm focus:outline-none"
                    placeholder="0"
                  />
                </div>
              </div>
              <div className="flex py-6">
                <label className="block  text-sm ">Product Quantity</label>
                <input
                  type="text"
                  className="w-[66%] ml-auto border border-gray-300 rounded-md px-3 py-2  focus:outline-none  text-sm"
                  placeholder="0"
                />
              </div>
              <div className="flex ">
                <label className="block  text-sm "> Product Slug</label>
                <input
                  type="text"
                  className="w-[66%] ml-auto border border-gray-300 rounded-md px-3 py-2  focus:outline-none  text-sm"
                  placeholder="Product Slug"
                />
              </div>
              <div className="flex py-6 pb-10">
                <label className="block  text-sm ">Product Tags</label>
                <input
                  type="text"
                  className="w-[66%] ml-auto border bg-gray-100 border-gray-300 rounded-md px-3 py-2  focus:outline-none  text-sm"
                  placeholder="Product Tag (Write then press enter to add new tag )"
                />
              </div>
            </div>
          </div>

          <footer className=" flex justify-center gap-6  px-6 py-6 text-sm bg-[#f9fafb]">
            <button
              onClick={() => setOpen(false)}
              className="cursor-pointer py-3 max-w-[630px] border border-gray-200 w-full rounded-md hover:bg-white bg-gray-100"
            >
              Cancel
            </button>
            <button className="cursor-pointer max-w-[630px] py-3 w-full bg-[#10b77f] text-white rounded-md hover:bg-teal-600">
              Add Product
            </button>
          </footer>
        </div>
      </div>
    </>
  );
}
