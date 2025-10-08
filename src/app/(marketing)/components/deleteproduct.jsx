"use client";
import { useState } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { AiOutlineExclamationCircle } from "react-icons/ai"; // for the icon like your screenshot

export default function DeleteProduct({ trigger, disabled }) {
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleDeleteClick = () => {
    setShowToast(true);
    setShowModal(false);

    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <>
      <div
        onClick={() => !disabled && setShowModal(true)}
        className=" w-full sm:w-auto inline-block"
      >
        {trigger ? (
          trigger
        ) : (
          <button
            disabled={disabled}
            className={`gap-1 w-full justify-center px-4 py-2 text-white flex rounded-md transition
              ${
                disabled
                  ? "bg-[#f69ba9] cursor-default"
                  : "bg-red-600 hover:bg-red-700 cursor-pointer"
              }`}
          >
            <RiDeleteBin6Line className="my-auto" />
            <p className="text-sm my-auto">Delete</p>
          </button>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-lg rounded-lg shadow-lg p-6 relative animate-slideUpCenter">
            <button
              onClick={() => setShowModal(false)}
              className="absolute cursor-pointer top-0 right-0 text-xs  px-2 py-0.5 m-5 border-1 border-red-300 rounded-sm text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>

            <div className="flex flex-col items-center justify-center ">
              <div className="text-[#f43f5e] my-4">
                <MdOutlineDeleteOutline className="text-4xl text-center" />
              </div>

              <h2 className="text-lg text-black text-center pt-3 pb-2">
                Are You Sure! Want to Delete ?
              </h2>

              <p className="text-sm text-center text-black py-4">
                Do you really want to delete these records? You can't view this
                in your list anymore if you delete!
              </p>

              <div className="flex gap-2 ml-auto text-sm">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 cursor-pointer bg-gray-100 text-gray-700 rounded-md hover:bg-white border-1 border-gray-200  transition"
                >
                  No, Keep It
                </button>
                <button
                  onClick={handleDeleteClick}
                  className="px-4 py-2 cursor-pointer bg-[#f43f5e] text-white rounded-md hover:bg-[#e11d48] transition"
                >
                  Yes, Delete It
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showToast && (
        <div className="fixed  top-5 left-1/2 transform -translate-x-1/2 bg-white shadow-lg rounded flex flex-col gap-2 z-50 overflow-hidden w-80">
          <button
            onClick={() => setShowToast(false)}
            className="ml-auto text-sm text-gray-500 px-3 hover:text-gray-800"
          >
            ✕
          </button>

          <div className="flex items-center gap-2 px-6 pb-2">
            <AiOutlineExclamationCircle className="text-red-500 text-xl" />
            <p className="text-sm text-gray-800">
              This feature is disabled for demo!
            </p>
          </div>

          <div className="h-1 w-full bg-red-500 animate-lineShrink"></div>
        </div>
      )}
      <style jsx>{`
        @keyframes lineShrink {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }

        .animate-lineShrink {
          animation: lineShrink 3s linear forwards;
        }
      `}</style>
    </>
  );
}
