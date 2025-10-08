"use client";
import { useState, useEffect } from "react";
import { FiX, FiUploadCloud } from "react-icons/fi";

export default function UpdateProductButton({
  open: externalOpen,
  setOpen: externalSetOpen,
  product,
}) {
  const [internalOpen, setInternalOpen] = useState(false);

  const open = externalOpen !== undefined ? externalOpen : internalOpen;
  const setOpen =
    externalSetOpen !== undefined ? externalSetOpen : setInternalOpen;

  const [hasVariants, setHasVariants] = useState(false);
  const [selected, setSelected] = useState("en");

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

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [open]);

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-[9998]"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-[85%] bg-white shadow-lg z-[9999] transform transition-transform duration-300 flex flex-col ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center bg-[#f9fafb] px-6 py-6">
          <div>
            <h2 className="text-xl ">Update Products</h2>
            <p className="text-black text-sm">
              Update products info, combinations and extras.{" "}
            </p>
          </div>

          <div className="flex gap-10">
            <select
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
              className="border text-sm    border-green-500 rounded-md flex px-2 pr-8 bg-gray-100 h-8  focus:outline-none"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang} className=" cursor-pointer text-center my-auto">
                  {lang}
                </option>
              ))}
            </select>

            <button
              onClick={() => setOpen(false)}
              className="p-3 rounded-full cursor-pointer bg-white text-red-600 shadow-md"
            >
              <FiX size={15} />
            </button>
          </div>
        </div>

        <div className="border-b px-4 border-gray-200 flex justify-between">
          <button className="px-4 py-2 cursor-pointer text-teal-600 border-b-2 border-teal-600 font-medium">
            Basic Info
          </button>

          <div className="flex items-center gap-3 px-3">
            <span className="text-orange-500 text-sm">
              Does this product have variants?
            </span>

            <button
              onClick={() => setHasVariants(!hasVariants)}
              className={`relative cursor-pointer flex items-center w-14 h-6 rounded-full transition-colors duration-300 ${
                hasVariants ? "bg-green-700" : "bg-red-500"
              }`}
            >
              <span
                className={`absolute left-0.5 w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                  hasVariants ? "translate-x-8" : "translate-x-0"
                }`}
              />
              <span className="text-sm mr-2 ml-auto">
                {hasVariants ? (
                  <span className="text-white mr-4">Yes</span>
                ) : (
                  <span className="text-white">No</span>
                )}
              </span>
            </button>
          </div>
        </div>

        <div className="px-6 overflow-y-auto h-[calc(100%-80px)]">
          <div className="flex pt-8">
            <label className="block  text-sm">Product Title/Name</label>
            <input
              type="text"
              defaultValue={product?.name || ""}
              className="w-[66%] ml-auto border  border-gray-200 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-teal-500 text-sm"
              placeholder="Product Title/Name"
            />
          </div>

          <div className="flex py-6">
            <label className="block  text-sm font-medium">
              Product Description
            </label>
            <textarea
              rows="4"
              defaultValue={product?.description || ""}
              className="w-[66%] ml-auto border border-gray-300 bg-[#f3f4f6] rounded-md px-3 py-2 focus:outline-none focus:ring-1 text-sm"
              placeholder="Product Description"
            ></textarea>
          </div>

          <div className="flex">
            <label className="block text-sm font-medium">Product Images</label>
            <div className="mt-2 w-[66%] ml-auto border-2 border-dashed border-gray-300 rounded-md flex flex-col items-center justify-center p-6 text-center cursor-pointer hover:border-teal-500 transition">
              <p className="p-2 text-3xl text-green-600">
                <FiUploadCloud />
              </p>
              <p className="text-sm">Drag your images here</p>
              <p className="text-gray-400 text-xs mt-1">
                (Only *.jpeg, *.webp and *.png images will be accepted)
              </p>
            </div>
          </div>

          <div className="flex py-6">
            <label className="block  text-sm">Product SKU</label>
            <input
              type="text"
              defaultValue={product?.sku || ""}
              className="w-[66%] ml-auto border border-gray-300 rounded-md px-3 py-2 focus:outline-none text-sm"
              placeholder="Product SKU"
            />
          </div>

          <div className="flex">
            <label className="block  text-sm">Product Barcode</label>
            <input
              type="text"
              defaultValue={product?.barcode || ""}
              className="w-[66%] ml-auto border border-gray-300 rounded-md px-3 py-2 focus:outline-none text-sm"
              placeholder="Product Barcode"
            />
          </div>

          <div className="flex py-6">
            <label className="block  text-sm">Category</label>
            <input
              type="text"
              defaultValue={product?.category || ""}
              className="w-[66%] ml-auto border border-gray-300 rounded-md px-3 py-2 focus:outline-none text-sm"
              placeholder="Select Category"
            />
          </div>

          <div className="flex">
            <label className="block  text-sm">Default Category</label>
            <select className="w-[66%] ml-auto border text-gray-400 border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none">
              <option>Default Category</option>
              <option>No Options Available</option>
            </select>
          </div>

          <div className="flex py-6">
            <label className="block  text-sm">Sale Price</label>
            <div className="flex items-center w-[66%] ml-auto border border-gray-300 rounded-md overflow-hidden">
              <span className="px-3 text-gray-500 bg-gray-50 border-r flex items-center text-sm border-gray-300">
                $
              </span>
              <input
                type="text"
                defaultValue={product?.salePrice || ""}
                className="w-full px-3 py-2 text-sm focus:outline-none"
                placeholder="0"
              />
            </div>
          </div>

          <div className="flex">
            <label className="block  text-sm">Regular Price</label>
            <div className="flex items-center w-[66%] ml-auto border border-gray-300 rounded-md overflow-hidden">
              <span className="px-3 text-gray-500 bg-gray-50 border-r flex items-center text-sm border-gray-300">
                $
              </span>
              <input
                type="text"
                defaultValue={product?.regularPrice || ""}
                className="w-full px-3 py-2 text-sm focus:outline-none"
                placeholder="0"
              />
            </div>
          </div>

          <div className="flex py-6">
            <label className="block  text-sm">Product Quantity</label>
            <input
              type="text"
              defaultValue={product?.quantity || ""}
              className="w-[66%] ml-auto border border-gray-300 rounded-md px-3 py-2 focus:outline-none text-sm"
              placeholder="0"
            />
          </div>

          <div className="flex">
            <label className="block  text-sm">Product Slug</label>
            <input
              type="text"
              defaultValue={product?.slug || ""}
              className="w-[66%] ml-auto border border-gray-300 rounded-md px-3 py-2 focus:outline-none text-sm"
              placeholder="Product Slug"
            />
          </div>

          <div className="flex py-6 pb-10">
            <label className="block  text-sm">Product Tags</label>
            <input
              type="text"
              defaultValue={product?.tags || ""}
              className="w-[66%] ml-auto border bg-gray-100 border-gray-300 rounded-md px-3 py-2 focus:outline-none text-sm"
              placeholder="Product Tag (Write then press enter to add new tag)"
            />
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
            Update Product
          </button>
        </footer>
      </div>
    </>
  );
}
