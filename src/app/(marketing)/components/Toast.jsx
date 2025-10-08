"use client";
import { useState, useEffect } from "react";

export default function Toast({ message, duration = 3000, onClose }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      if (onClose) onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <>
      {show && (
        <div className="fixed top-5 right-0 bg-red-600 text-white px-4 py-2 rounded shadow-lg animate-slideMarquee z-50">
          {message}
        </div>
      )}

      <style jsx>{`
        @keyframes slideMarquee {
          0% {
            transform: translateX(100%);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          100% {
            transform: translateX(-100%);
            opacity: 1;
          }
        }
        .animate-slideMarquee {
          animation: slideMarquee 3s linear forwards;
        }
      `}</style>
    </>
  );
}
