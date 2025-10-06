"use client";
import { useState } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { MdOutlineDeleteOutline } from "react-icons/md";

export default function DeleteProduct({ trigger, onConfirm, disabled }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div
        onClick={() => !disabled && setShowModal(true)}
        className="inline-block"
      >
        {trigger ? (
          trigger
        ) : (
          <button
            disabled={disabled}
            className={`gap-1 justify-center px-4 py-2 text-white flex rounded-md transition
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
              className="absolute top-0 right-0 px-5 py-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>

            <div className="flex flex-col items-center justify-center gap-4">
              <div className="text-[#f43f5e] my-4">
                <MdOutlineDeleteOutline className="text-4xl text-center" />
              </div>

              <h2 className="text-lg text-black text-center">
                Are You Sure! Want to Delete{" "}
                <span className="text-[#f43f5e]">Selected Products?</span>
              </h2>

              <p className="text-sm text-center text-black">
                Do you really want to delete these records? You can't view them
                in your list anymore if you delete!
              </p>

              <div className="flex gap-2 ml-auto text-sm">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-300 transition"
                >
                  No, Keep It
                </button>
                <button
                  onClick={() => {
                    if (onConfirm) onConfirm();
                    setShowModal(false);
                  }}
                  className="px-4 py-2 bg-[#f43f5e] text-white rounded-md hover:bg-[#e11d48] transition"
                >
                  Yes, Delete It
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideUpCenter {
          from {
            transform: translate(50%, 50%) scale(0.4);
            opacity: 0;
          }
          to {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
        }
        .animate-slideUpCenter {
          animation: slideUpCenter 0.2s ease-out;
        }
      `}</style>
    </>
  );
}
